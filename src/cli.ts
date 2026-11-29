import { readFileSync } from "node:fs";
import { isAddress } from "viem";
import { sendWebhook, syncGitHubIssue } from "./alerts.js";
import { checkNames, createEnsClient, type CheckNameInput } from "./ens.js";
import {
  buildSummary,
  formatJson,
  formatMarkdown,
  formatTable,
} from "./format.js";
import type { FailOnLevel, OutputFormat } from "./types.js";
import {
  DEFAULT_SUBGRAPH_URL,
  discoverWalletNames,
  resolveWalletAddress,
} from "./wallet.js";

const VERSION = "0.1.0";

const HELP_TEXT = `ens-watch v${VERSION} — Monitor ENS domain expirations and grace periods

Usage:
  ens-watch [options] [name1.eth name2.eth ...]

Inputs:
  name.eth                 One or more ENS names to check
  -w, --wallet <addr|ens>  Discover and check every ENS name owned by a wallet (repeatable)
  -f, --file <path>        Read names or wallets (one per line; # comments ignored)

Options:
  --warn-days <n>          Warn when expiry is within N days (default: 30, env: ENS_WARN_DAYS)
  --fail-on <level>        Exit 1 on: expiring | grace | expired | never (default: expiring)
  --format <fmt>           Output format: table | markdown | json (default: table)
  --rpc <url>              Ethereum mainnet JSON-RPC URL (env: ENS_RPC_URL)
  --subgraph <url>         ENS subgraph URL for --wallet (env: ENS_SUBGRAPH_URL)
  --subgraph-api-key <key> Bearer API key for --subgraph (env: THEGRAPH_API_KEY)
  --include-expired        Include lapsed names in --wallet discovery
  --include-subnames       Include 3LD+ subnames in --wallet discovery
  --webhook <url>          POST alert payload to webhook (Discord, Slack, or generic JSON; env: ENS_WEBHOOK_URL)
  --webhook-secret <sec>   HMAC-SHA256 signing secret for webhook (env: ENS_WEBHOOK_SECRET)
  --webhook-always         Send webhook even when all names are healthy
  --github-issue           Open/update/auto-close a GitHub issue on alerts
  --github-repo <o/r>      GitHub repo for --github-issue (env: GITHUB_REPOSITORY)
  --github-token <tok>     GitHub token for --github-issue (env: GITHUB_TOKEN)
  --no-auto-close          Do not auto-close the GitHub issue when healthy
  --no-color               Disable ANSI colors in table output
  -v, --version            Show version
  -h, --help               Show this help

Exit codes:
  0  All checked names are healthy (or --fail-on never)
  1  One or more names matched the --fail-on alert threshold
  2  Configuration, usage, or runtime error
`;

export interface ParsedArgs {
  names: string[];
  wallets: string[];
  files: string[];
  warnDays: number;
  failOn: FailOnLevel;
  format: OutputFormat;
  rpcUrl?: string;
  subgraphUrl: string;
  subgraphApiKey?: string;
  includeExpired: boolean;
  includeSubnames: boolean;
  webhookUrl?: string;
  webhookSecret?: string;
  webhookAlways: boolean;
  githubIssue: boolean;
  githubRepo?: string;
  githubToken?: string;
  autoCloseIssue: boolean;
  noColor: boolean;
  help: boolean;
  version: boolean;
}

const VALID_FAIL_ON: FailOnLevel[] = ["never", "expired", "grace", "expiring"];
const VALID_FORMATS: OutputFormat[] = ["table", "markdown", "json"];

export function parseArgs(
  argv: string[],
  env: Record<string, string | undefined> = process.env,
): ParsedArgs {
  const warnDaysEnv = env.ENS_WARN_DAYS ? Number(env.ENS_WARN_DAYS) : 30;
  const parsed: ParsedArgs = {
    names: [],
    wallets: [],
    files: [],
    warnDays: Number.isFinite(warnDaysEnv) ? warnDaysEnv : 30,
    failOn: "expiring",
    format: "table",
    rpcUrl: env.ENS_RPC_URL || undefined,
    subgraphUrl: env.ENS_SUBGRAPH_URL || DEFAULT_SUBGRAPH_URL,
    subgraphApiKey: env.THEGRAPH_API_KEY || undefined,
    includeExpired: false,
    includeSubnames: false,
    webhookUrl: env.ENS_WEBHOOK_URL || undefined,
    webhookSecret: env.ENS_WEBHOOK_SECRET || undefined,
    webhookAlways: false,
    githubIssue: false,
    githubRepo: env.GITHUB_REPOSITORY || undefined,
    githubToken: env.GITHUB_TOKEN || undefined,
    autoCloseIssue: true,
    noColor: Boolean(env.NO_COLOR),
    help: false,
    version: false,
  };

  const nextValue = (idx: number, flag: string): string => {
    const val = argv[idx + 1];
    if (val === undefined || val.startsWith("-")) {
      throw new Error(`Missing value for ${flag}`);
    }
    return val;
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "-h" || arg === "--help") {
      parsed.help = true;
    } else if (arg === "-v" || arg === "--version") {
      parsed.version = true;
    } else if (arg === "-w" || arg === "--wallet") {
      parsed.wallets.push(nextValue(i, arg));
      i++;
    } else if (arg.startsWith("--wallet=")) {
      parsed.wallets.push(arg.slice("--wallet=".length));
    } else if (arg === "-f" || arg === "--file") {
      parsed.files.push(nextValue(i, arg));
      i++;
    } else if (arg.startsWith("--file=")) {
      parsed.files.push(arg.slice("--file=".length));
    } else if (arg === "--warn-days") {
      const val = Number(nextValue(i, arg));
      if (!Number.isFinite(val) || val < 0) {
        throw new Error(`Invalid --warn-days value: ${argv[i + 1]}`);
      }
      parsed.warnDays = val;
      i++;
    } else if (arg.startsWith("--warn-days=")) {
      const val = Number(arg.slice("--warn-days=".length));
      if (!Number.isFinite(val) || val < 0) {
        throw new Error(`Invalid --warn-days value: ${arg}`);
      }
      parsed.warnDays = val;
    } else if (arg === "--fail-on") {
      const val = nextValue(i, arg) as FailOnLevel;
      if (!VALID_FAIL_ON.includes(val)) {
        throw new Error(
          `Invalid --fail-on "${val}": expected one of ${VALID_FAIL_ON.join(", ")}`,
        );
      }
      parsed.failOn = val;
      i++;
    } else if (arg.startsWith("--fail-on=")) {
      const val = arg.slice("--fail-on=".length) as FailOnLevel;
      if (!VALID_FAIL_ON.includes(val)) {
        throw new Error(
          `Invalid --fail-on "${val}": expected one of ${VALID_FAIL_ON.join(", ")}`,
        );
      }
      parsed.failOn = val;
    } else if (arg === "--format") {
      const val = nextValue(i, arg) as OutputFormat;
      if (!VALID_FORMATS.includes(val)) {
        throw new Error(
          `Invalid --format "${val}": expected one of ${VALID_FORMATS.join(", ")}`,
        );
      }
      parsed.format = val;
      i++;
    } else if (arg.startsWith("--format=")) {
      const val = arg.slice("--format=".length) as OutputFormat;
      if (!VALID_FORMATS.includes(val)) {
        throw new Error(
          `Invalid --format "${val}": expected one of ${VALID_FORMATS.join(", ")}`,
        );
      }
      parsed.format = val;
    } else if (arg === "--rpc") {
      parsed.rpcUrl = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--rpc=")) {
      parsed.rpcUrl = arg.slice("--rpc=".length);
    } else if (arg === "--subgraph") {
      parsed.subgraphUrl = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--subgraph=")) {
      parsed.subgraphUrl = arg.slice("--subgraph=".length);
    } else if (arg === "--subgraph-api-key") {
      parsed.subgraphApiKey = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--subgraph-api-key=")) {
      parsed.subgraphApiKey = arg.slice("--subgraph-api-key=".length);
    } else if (arg === "--include-expired") {
      parsed.includeExpired = true;
    } else if (arg === "--include-subnames") {
      parsed.includeSubnames = true;
    } else if (arg === "--webhook") {
      parsed.webhookUrl = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--webhook=")) {
      parsed.webhookUrl = arg.slice("--webhook=".length);
    } else if (arg === "--webhook-secret") {
      parsed.webhookSecret = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--webhook-secret=")) {
      parsed.webhookSecret = arg.slice("--webhook-secret=".length);
    } else if (arg === "--webhook-always") {
      parsed.webhookAlways = true;
    } else if (arg === "--github-issue") {
      parsed.githubIssue = true;
    } else if (arg === "--github-repo") {
      parsed.githubRepo = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--github-repo=")) {
      parsed.githubRepo = arg.slice("--github-repo=".length);
    } else if (arg === "--github-token") {
      parsed.githubToken = nextValue(i, arg);
      i++;
    } else if (arg.startsWith("--github-token=")) {
      parsed.githubToken = arg.slice("--github-token=".length);
    } else if (arg === "--no-auto-close") {
      parsed.autoCloseIssue = false;
    } else if (arg === "--no-color") {
      parsed.noColor = true;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      parsed.names.push(arg);
    }
  }

  return parsed;
}

function loadEntriesFromFile(filePath: string): {
  names: string[];
  wallets: string[];
} {
  const content = readFileSync(filePath, "utf8");
  const names: string[] = [];
  const wallets: string[] = [];

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    if (line.toLowerCase().startsWith("wallet:")) {
      wallets.push(line.slice("wallet:".length).trim());
    } else if (isAddress(line)) {
      wallets.push(line);
    } else {
      names.push(line);
    }
  }

  return { names, wallets };
}

async function main(): Promise<number> {
  let args: ParsedArgs;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
    console.error("Run `ens-watch --help` for usage.");
    return 2;
  }

  if (args.help) {
    console.log(HELP_TEXT);
    return 0;
  }
  if (args.version) {
    console.log(`ens-watch ${VERSION}`);
    return 0;
  }

  for (const filePath of args.files) {
    try {
      const loaded = loadEntriesFromFile(filePath);
      args.names.push(...loaded.names);
      args.wallets.push(...loaded.wallets);
    } catch (err) {
      console.error(
        `Error reading file "${filePath}": ${err instanceof Error ? err.message : String(err)}`,
      );
      return 2;
    }
  }

  if (args.names.length === 0 && args.wallets.length === 0) {
    console.error(
      "Error: Provide at least one ENS name, --wallet <address|ens>, or --file <path>.",
    );
    console.error("Run `ens-watch --help` for usage.");
    return 2;
  }

  const { client, displayRpcUrl } = createEnsClient(args.rpcUrl);
  const inputs: CheckNameInput[] = args.names.map((name) => ({
    name,
    source: "cli",
  }));

  for (const walletInput of args.wallets) {
    try {
      const addr = await resolveWalletAddress(walletInput, client);
      const discovery = await discoverWalletNames(addr, {
        subgraphUrl: args.subgraphUrl,
        subgraphApiKey: args.subgraphApiKey,
        includeExpired: args.includeExpired,
        includeSubnames: args.includeSubnames,
      });
      for (const name of discovery.names) {
        inputs.push({ name, source: `wallet:${addr}` });
      }
      if (discovery.skippedUnreadableLabels > 0) {
        console.error(
          `Note: skipped ${discovery.skippedUnreadableLabels} unindexed labelhash name(s) for ${addr}`,
        );
      }
    } catch (err) {
      console.error(
        `Error discovering names for wallet "${walletInput}": ${err instanceof Error ? err.message : String(err)}`,
      );
      return 2;
    }
  }

  let results;
  try {
    results = await checkNames(inputs, {
      client,
      warnDays: args.warnDays,
    });
  } catch (err) {
    console.error(
      `Error checking ENS names: ${err instanceof Error ? err.message : String(err)}`,
    );
    return 2;
  }

  const summary = buildSummary(results, {
    warnDays: args.warnDays,
    failOn: args.failOn,
    rpcUrl: displayRpcUrl,
  });

  if (args.format === "json") {
    console.log(formatJson(summary));
  } else if (args.format === "markdown") {
    console.log(formatMarkdown(summary));
  } else {
    console.log(
      formatTable(summary, {
        color: !args.noColor && Boolean(process.stdout.isTTY),
      }),
    );
  }

  if (args.webhookUrl && (summary.alerting.length > 0 || args.webhookAlways)) {
    try {
      const res = await sendWebhook(args.webhookUrl, summary, {
        secret: args.webhookSecret,
      });
      console.error(`Webhook alert sent (${res.provider}, HTTP ${res.status}).`);
    } catch (err) {
      console.error(
        `Error sending webhook: ${err instanceof Error ? err.message : String(err)}`,
      );
      return 2;
    }
  }

  if (args.githubIssue) {
    if (!args.githubRepo || !args.githubToken) {
      console.error(
        "Error: --github-issue requires --github-repo (or GITHUB_REPOSITORY) and --github-token (or GITHUB_TOKEN).",
      );
      return 2;
    }
    try {
      const res = await syncGitHubIssue(summary, {
        repo: args.githubRepo,
        token: args.githubToken,
        autoClose: args.autoCloseIssue,
      });
      if (res.action !== "noop") {
        console.error(
          `GitHub issue ${res.action}: #${res.issueNumber} (${res.issueUrl})`,
        );
      }
    } catch (err) {
      console.error(
        `Error syncing GitHub issue: ${err instanceof Error ? err.message : String(err)}`,
      );
      return 2;
    }
  }

  return summary.shouldFail ? 1 : 0;
}

const isDirectRun =
  process.argv[1] &&
  (process.argv[1].endsWith("/cli.js") ||
    process.argv[1].endsWith("/ens-watch") ||
    process.argv[1].endsWith("\\cli.js") ||
    process.argv[1].endsWith("\\ens-watch"));

if (isDirectRun) {
  main().then(
    (code) => {
      process.exitCode = code;
    },
    (err) => {
      console.error(err);
      process.exitCode = 2;
    },
  );
}
