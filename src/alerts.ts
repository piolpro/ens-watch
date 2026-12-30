import { createHmac } from "node:crypto";
import { formatMarkdown } from "./format.js";
import type { EnsCheckResult, WatchSummary } from "./types.js";

export interface WebhookOptions {
  secret?: string;
  fetchFn?: typeof fetch;
}

export interface WebhookResult {
  sent: boolean;
  status: number;
  provider: "discord" | "slack" | "generic";
}

function detectProvider(url: string): "discord" | "slack" | "generic" {
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname.endsWith("discord.com") ||
      parsed.hostname.endsWith("discordapp.com")
    ) {
      if (parsed.pathname.includes("/api/webhooks/")) return "discord";
    }
    if (parsed.hostname === "hooks.slack.com") {
      return "slack";
    }
  } catch {
    // fall through to generic
  }
  return "generic";
}

function summarizeItemLine(r: EnsCheckResult): string {
  const exp = r.expiresAt ? r.expiresAt.slice(0, 10) : "n/a";
  if (r.status === "grace") {
    return `${r.normalizedName} — GRACE PERIOD (${r.graceDaysRemaining?.toFixed(1) ?? "?"}d left in grace, expired ${exp})`;
  }
  if (r.status === "expired") {
    return `${r.normalizedName} — EXPIRED (lapsed ${exp})`;
  }
  if (r.status === "expiring") {
    return `${r.normalizedName} — EXPIRING in ${r.daysRemaining?.toFixed(1) ?? "?"}d (${exp})`;
  }
  return `${r.normalizedName} — ${r.status.toUpperCase()} (${exp})`;
}

export function buildWebhookPayload(
  url: string,
  summary: WatchSummary,
): { provider: "discord" | "slack" | "generic"; body: unknown } {
  const provider = detectProvider(url);
  const items = summary.alerting.length > 0 ? summary.alerting : summary.results;
  const headline =
    summary.alerting.length > 0
      ? `ENS Watch Alert: ${summary.alerting.length} name${summary.alerting.length === 1 ? "" : "s"} expiring or lapsed`
      : `ENS Watch: All ${summary.total} names healthy`;

  if (provider === "discord") {
    const hasCritical = summary.alerting.some(
      (r) => r.status === "expired" || r.status === "grace",
    );
    const color =
      summary.alerting.length === 0
        ? 0x2ecc71
        : hasCritical
          ? 0xe74c3c
          : 0xf39c12;

    return {
      provider,
      body: {
        embeds: [
          {
            title: headline,
            color,
            description: items
              .slice(0, 20)
              .map((r) => `• ${summarizeItemLine(r)}`)
              .join("\n"),
            footer: {
              text: `ens-watch · checked ${summary.total} names · warn <= ${summary.warnDays}d`,
            },
            timestamp: summary.checkedAt,
          },
        ],
      },
    };
  }

  if (provider === "slack") {
    const lines = items.slice(0, 20).map((r) => `• ${summarizeItemLine(r)}`);
    return {
      provider,
      body: {
        text: `${headline}\n${lines.join("\n")}`,
      },
    };
  }

  return {
    provider,
    body: {
      event: summary.alerting.length > 0 ? "ens.expiry.alert" : "ens.expiry.ok",
      checkedAt: summary.checkedAt,
      warnDays: summary.warnDays,
      failOn: summary.failOn,
      total: summary.total,
      counts: summary.counts,
      alerting: summary.alerting,
      results: summary.results,
    },
  };
}

export async function sendWebhook(
  url: string,
  summary: WatchSummary,
  options: WebhookOptions = {},
): Promise<WebhookResult> {
  const fetchFn = options.fetchFn ?? fetch;
  const { provider, body } = buildWebhookPayload(url, summary);
  const rawBody = JSON.stringify(body);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": "ens-watch/0.1.0",
  };

  if (options.secret) {
    const sig = createHmac("sha256", options.secret)
      .update(rawBody)
      .digest("hex");
    headers["X-ENS-Watch-Signature"] = `sha256=${sig}`;
  }

  const res = await fetchFn(url, {
    method: "POST",
    headers,
    body: rawBody,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Webhook POST failed (HTTP ${res.status}): ${text.slice(0, 200)}`);
  }

  return { sent: true, status: res.status, provider };
}

export interface GitHubIssueOptions {
  repo: string; // owner/repo
  token: string;
  label?: string;
  autoClose?: boolean;
  apiBaseUrl?: string;
  fetchFn?: typeof fetch;
}

export interface GitHubIssueResult {
  action: "created" | "updated" | "closed" | "noop";
  issueNumber?: number;
  issueUrl?: string;
}

interface GitHubIssue {
  pull_request?: unknown;
  number: number;
  title: string;
  html_url: string;
  body: string | null;
}

const ISSUE_TITLE_PREFIX = "[ens-watch]";

export async function syncGitHubIssue(
  summary: WatchSummary,
  options: GitHubIssueOptions,
): Promise<GitHubIssueResult> {
  const {
    repo,
    token,
    label = "ens-watch",
    autoClose = true,
    apiBaseUrl = process.env.GITHUB_API_URL || "https://api.github.com",
    fetchFn = fetch,
  } = options;

  if (!repo.includes("/")) {
    throw new Error(`Invalid GitHub repo "${repo}": expected "owner/repo"`);
  }

  const base = apiBaseUrl.replace(/\/+$/, "");
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
    "User-Agent": "ens-watch/0.1.0",
  };

  // Find existing open [ens-watch] issue
  const listRes = await fetchFn(
    `${base}/repos/${repo}/issues?state=open&per_page=50`,
    { headers },
  );
  if (!listRes.ok) {
    const text = await listRes.text().catch(() => "");
    throw new Error(
      `GitHub API list issues failed (HTTP ${listRes.status}): ${text.slice(0, 200)}`,
    );
  }
  const openIssues = (await listRes.json()) as GitHubIssue[];
  const existing = openIssues.find((i) =>
    !i.pull_request && i.title.startsWith(ISSUE_TITLE_PREFIX) && Boolean(i.body?.includes("<!-- ens-watch-managed -->")),
  );

  if (summary.alerting.length === 0) {
    if (existing && autoClose && summary.total > 0 && summary.counts.error === 0) {
      await fetchFn(`${base}/repos/${repo}/issues/${existing.number}/comments`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          body: `All ${summary.total} watched ENS names are now healthy (checked at \`${summary.checkedAt}\`). Closing automatically.`,
        }),
      });

      const closeRes = await fetchFn(
        `${base}/repos/${repo}/issues/${existing.number}`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({ state: "closed" }),
        },
      );
      if (!closeRes.ok) {
        const text = await closeRes.text().catch(() => "");
        throw new Error(
          `GitHub API close issue failed (HTTP ${closeRes.status}): ${text.slice(0, 200)}`,
        );
      }
      return {
        action: "closed",
        issueNumber: existing.number,
        issueUrl: existing.html_url,
      };
    }
    return { action: "noop" };
  }

  const title = `${ISSUE_TITLE_PREFIX} ${summary.alerting.length} ENS name${summary.alerting.length === 1 ? "" : "s"} expiring or lapsed`;
  const body = `${formatMarkdown(summary)}\n\n<!-- ens-watch-managed -->`;

  if (existing) {
    const patchRes = await fetchFn(
      `${base}/repos/${repo}/issues/${existing.number}`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify({ title, body }),
      },
    );
    if (!patchRes.ok) {
      const text = await patchRes.text().catch(() => "");
      throw new Error(
        `GitHub API update issue failed (HTTP ${patchRes.status}): ${text.slice(0, 200)}`,
      );
    }
    return {
      action: "updated",
      issueNumber: existing.number,
      issueUrl: existing.html_url,
    };
  }

  const createPayload: Record<string, unknown> = { title, body };
  if (label) {
    createPayload.labels = [label];
  }

  let createRes = await fetchFn(`${base}/repos/${repo}/issues`, {
    method: "POST",
    headers,
    body: JSON.stringify(createPayload),
  });

  // Retry without labels if label permissions/validation rejected it
  if (createRes.status === 422 && label) {
    createRes = await fetchFn(`${base}/repos/${repo}/issues`, {
      method: "POST",
      headers,
      body: JSON.stringify({ title, body }),
    });
  }

  if (!createRes.ok) {
    const text = await createRes.text().catch(() => "");
    throw new Error(
      `GitHub API create issue failed (HTTP ${createRes.status}): ${text.slice(0, 200)}`,
    );
  }

  const created = (await createRes.json()) as GitHubIssue;
  return {
    action: "created",
    issueNumber: created.number,
    issueUrl: created.html_url,
  };
}
