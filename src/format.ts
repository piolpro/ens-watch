import { shouldAlert } from "./ens.js";
import type {
  EnsCheckResult,
  EnsStatus,
  FailOnLevel,
  WatchSummary,
} from "./types.js";

export function buildSummary(
  results: EnsCheckResult[],
  options: {
    warnDays: number;
    failOn: FailOnLevel;
    rpcUrl: string;
    checkedAt?: string;
  },
): WatchSummary {
  const counts: Record<EnsStatus, number> = {
    ok: 0,
    expiring: 0,
    grace: 0,
    expired: 0,
    unregistered: 0,
    "no-expiry": 0,
    error: 0,
  };

  for (const r of results) {
    counts[r.status]++;
  }

  const alerting = results.filter((r) => shouldAlert(r.status, options.failOn));

  return {
    checkedAt: options.checkedAt ?? new Date().toISOString(),
    warnDays: options.warnDays,
    failOn: options.failOn,
    rpcUrl: options.rpcUrl,
    total: results.length,
    counts,
    alerting,
    shouldFail: alerting.length > 0,
    results,
  };
}

function shortDate(iso: string | null): string {
  if (!iso) return "-";
  return iso.slice(0, 10);
}

function shortAddr(addr: string | null): string {
  if (!addr) return "-";
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function formatDays(r: EnsCheckResult): string {
  if (r.status === "grace" && r.graceDaysRemaining !== null) {
    return `${r.graceDaysRemaining.toFixed(1)}d grace`;
  }
  if (r.daysRemaining === null) return "-";
  if (r.daysRemaining < 0) return `${Math.abs(r.daysRemaining).toFixed(1)}d ago`;
  return `${r.daysRemaining.toFixed(1)}d`;
}

const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

function colorStatus(status: EnsStatus, useColor: boolean): string {
  const label = status.toUpperCase();
  if (!useColor) return label;
  switch (status) {
    case "ok":
      return `${ANSI.green}${label}${ANSI.reset}`;
    case "expiring":
      return `${ANSI.yellow}${label}${ANSI.reset}`;
    case "grace":
      return `${ANSI.magenta}${ANSI.bold}${label}${ANSI.reset}`;
    case "expired":
    case "error":
      return `${ANSI.red}${ANSI.bold}${label}${ANSI.reset}`;
    case "unregistered":
    case "no-expiry":
      return `${ANSI.dim}${label}${ANSI.reset}`;
  }
}

export function formatTable(
  summary: WatchSummary,
  options: { color?: boolean } = {},
): string {
  const useColor = options.color ?? false;

  if (summary.results.length === 0) {
    return "No ENS names found to check.";
  }

  const headers = [
    "NAME",
    "STATUS",
    "EXPIRES",
    "TIME LEFT",
    "GRACE ENDS",
    "OWNER",
    "WRAPPED",
  ];

  const rawRows = summary.results.map((r) => [
    r.normalizedName,
    r.status.toUpperCase(),
    shortDate(r.expiresAt),
    formatDays(r),
    r.status === "grace" || r.status === "expiring" || r.status === "expired"
      ? shortDate(r.graceEndsAt)
      : "-",
    shortAddr(r.owner),
    r.wrapped ? "yes" : "no",
  ]);

  const widths = headers.map((h, i) =>
    Math.max(h.length, ...rawRows.map((row) => row[i]!.length)),
  );

  const pad = (val: string, width: number) =>
    val + " ".repeat(Math.max(0, width - val.length));

  const lines: string[] = [];
  const headerLine = headers.map((h, i) => pad(h, widths[i]!)).join("  ");
  lines.push(useColor ? `${ANSI.bold}${headerLine}${ANSI.reset}` : headerLine);
  lines.push(widths.map((w) => "-".repeat(w)).join("  "));

  for (let idx = 0; idx < summary.results.length; idx++) {
    const r = summary.results[idx]!;
    const raw = rawRows[idx]!;
    const cols = raw.map((cell, i) => {
      if (i === 1) {
        const padded = pad(cell, widths[i]!);
        return padded.replace(cell, colorStatus(r.status, useColor));
      }
      return pad(cell, widths[i]!);
    });
    lines.push(cols.join("  "));
  }

  lines.push("");
  const parts: string[] = [`Checked ${summary.total} name${summary.total === 1 ? "" : "s"}`];
  if (summary.counts.expired > 0) parts.push(`${summary.counts.expired} expired`);
  if (summary.counts.grace > 0) parts.push(`${summary.counts.grace} in grace`);
  if (summary.counts.expiring > 0) parts.push(`${summary.counts.expiring} expiring (<=${summary.warnDays}d)`);
  if (summary.counts.ok > 0) parts.push(`${summary.counts.ok} ok`);
  if (summary.counts.unregistered > 0) parts.push(`${summary.counts.unregistered} unregistered`);
  if (summary.counts["no-expiry"] > 0) parts.push(`${summary.counts["no-expiry"]} no-expiry`);
  if (summary.counts.error > 0) parts.push(`${summary.counts.error} error`);

  lines.push(parts.join(" · "));
  return lines.join("\n");
}

function statusBadge(status: EnsStatus): string {
  switch (status) {
    case "ok":
      return "OK";
    case "expiring":
      return "EXPIRING";
    case "grace":
      return "GRACE PERIOD";
    case "expired":
      return "EXPIRED";
    case "unregistered":
      return "UNREGISTERED";
    case "no-expiry":
      return "NO EXPIRY";
    case "error":
      return "ERROR";
  }
}

export function formatMarkdown(summary: WatchSummary): string {
  const lines: string[] = [];
  const attentionCount =
    summary.counts.expired + summary.counts.grace + summary.counts.expiring;

  if (attentionCount > 0) {
    lines.push(
      `## ENS Expiry Alert: ${attentionCount} ${attentionCount === 1 ? "name needs" : "names need"} attention`,
    );
  } else {
    lines.push(`## ENS Watch: All ${summary.total} names healthy`);
  }

  lines.push("");
  lines.push(
    `Checked at \`${summary.checkedAt}\` · warning threshold: **${summary.warnDays} days** · fail-on: \`${summary.failOn}\``,
  );
  lines.push("");

  if (summary.results.length === 0) {
    lines.push("_No ENS names checked._");
    return lines.join("\n");
  }

  lines.push("| Name | Status | Expires | Time Left | Grace Ends | Owner | Renew |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- |");

  for (const r of summary.results) {
    const renewUrl = `https://app.ens.domains/${encodeURIComponent(r.normalizedName)}`;
    const renewCell = r.isEth2ld ? `[Renew](${renewUrl})` : "-";
    lines.push(
      `| \`${r.normalizedName}\` | **${statusBadge(r.status)}** | ${shortDate(r.expiresAt)} | ${formatDays(r)} | ${shortDate(r.graceEndsAt)} | \`${shortAddr(r.owner)}\` | ${renewCell} |`,
    );
  }

  return lines.join("\n");
}

export function formatJson(summary: WatchSummary): string {
  return JSON.stringify(summary, null, 2);
}
