export type EnsStatus =
  | "ok"
  | "expiring"
  | "grace"
  | "expired"
  | "unregistered"
  | "no-expiry"
  | "error";

export type FailOnLevel = "never" | "expired" | "grace" | "expiring";

export type OutputFormat = "table" | "markdown" | "json";

export interface EnsCheckResult {
  name: string;
  normalizedName: string;
  status: EnsStatus;
  isEth2ld: boolean;
  wrapped: boolean;
  owner: string | null;
  registrant: string | null;
  expiresAt: string | null;
  expiresTimestamp: number | null;
  daysRemaining: number | null;
  graceEndsAt: string | null;
  graceEndsTimestamp: number | null;
  graceDaysRemaining: number | null;
  fuses: number | null;
  source?: string;
  error?: string;
}

export interface WatchSummary {
  checkedAt: string;
  warnDays: number;
  failOn: FailOnLevel;
  rpcUrl: string;
  total: number;
  counts: Record<EnsStatus, number>;
  alerting: EnsCheckResult[];
  shouldFail: boolean;
  results: EnsCheckResult[];
}
