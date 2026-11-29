import { isAddress, type PublicClient } from "viem";
import { normalize } from "viem/ens";
import { GRACE_PERIOD_SECONDS } from "./ens.js";

export const DEFAULT_SUBGRAPH_URL =
  "https://api.thegraph.com/subgraphs/name/ensdomains/ens";

export interface DiscoverWalletOptions {
  subgraphUrl?: string;
  subgraphApiKey?: string;
  includeExpired?: boolean;
  includeSubnames?: boolean;
  maxNames?: number;
  nowSec?: number;
  fetchFn?: typeof fetch;
}

export interface WalletDiscoveryResult {
  address: string;
  names: string[];
  skippedUnreadableLabels: number;
  skippedInvalidNames: number;
}

const UNREADABLE_LABEL_RE = /\[[0-9a-fA-F]{64}\]/;

interface SubgraphRegistration {
  expiryDate: string;
  domain: { name: string | null } | null;
}

interface SubgraphDomain {
  name: string | null;
  expiryDate: string | null;
}

interface SubgraphResponse {
  data?: {
    registrations?: SubgraphRegistration[];
    wrapped?: SubgraphDomain[];
    controlled?: SubgraphDomain[];
  };
  errors?: Array<{ message: string }>;
}

const WALLET_QUERY_ACTIVE = /* GraphQL */ `
  query WalletEnsNamesActive(
    $addr: String!
    $minRegExpiry: BigInt!
    $minDomExpiry: BigInt!
    $first: Int!
    $skip: Int!
  ) {
    registrations(
      first: $first
      skip: $skip
      where: { registrant: $addr, expiryDate_gt: $minRegExpiry }
      orderBy: expiryDate
      orderDirection: asc
    ) {
      expiryDate
      domain {
        name
      }
    }
    wrapped: domains(
      first: $first
      skip: $skip
      where: { wrappedOwner: $addr, expiryDate_gt: $minDomExpiry }
    ) {
      name
      expiryDate
    }
    controlled: domains(
      first: $first
      skip: $skip
      where: { owner: $addr, expiryDate_gt: $minDomExpiry }
    ) {
      name
      expiryDate
    }
  }
`;

const WALLET_QUERY_ALL = /* GraphQL */ `
  query WalletEnsNamesAll($addr: String!, $first: Int!, $skip: Int!) {
    registrations(
      first: $first
      skip: $skip
      where: { registrant: $addr }
      orderBy: expiryDate
      orderDirection: desc
    ) {
      expiryDate
      domain {
        name
      }
    }
    wrapped: domains(
      first: $first
      skip: $skip
      where: { wrappedOwner: $addr }
    ) {
      name
      expiryDate
    }
    controlled: domains(
      first: $first
      skip: $skip
      where: { owner: $addr }
    ) {
      name
      expiryDate
    }
  }
`;

export async function resolveWalletAddress(
  input: string,
  client: PublicClient,
): Promise<string> {
  const trimmed = input.trim();
  if (isAddress(trimmed)) {
    return trimmed.toLowerCase();
  }
  if (trimmed.includes(".")) {
    const normalized = normalize(trimmed);
    const resolved = await client.getEnsAddress({ name: normalized });
    if (!resolved) {
      throw new Error(`Could not resolve ENS name "${trimmed}" to an address`);
    }
    return resolved.toLowerCase();
  }
  throw new Error(
    `Invalid wallet "${trimmed}": expected an 0x Ethereum address or ENS name`,
  );
}

function classifyCandidateName(
  name: string | null | undefined,
  includeSubnames: boolean,
): { verdict: "ok"; normalized: string } | { verdict: "unreadable" | "invalid" | "skip" } {
  if (!name) return { verdict: "skip" };
  if (name.endsWith(".addr.reverse")) return { verdict: "skip" };
  if (UNREADABLE_LABEL_RE.test(name)) return { verdict: "unreadable" };
  if (!name.includes(".")) return { verdict: "skip" };
  if (!includeSubnames) {
    const parts = name.split(".");
    if (parts.length !== 2 || parts[1] !== "eth") return { verdict: "skip" };
  }
  try {
    return { verdict: "ok", normalized: normalize(name) };
  } catch {
    return { verdict: "invalid" };
  }
}

async function postSubgraphWithRetry(
  url: string,
  headers: Record<string, string>,
  payload: string,
  fetchFn: typeof fetch,
): Promise<SubgraphResponse> {
  let lastStatus = 0;
  let lastBody = "";

  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetchFn(url, {
      method: "POST",
      headers,
      body: payload,
    });

    if (res.ok) {
      return (await res.json()) as SubgraphResponse;
    }

    lastStatus = res.status;
    lastBody = await res.text().catch(() => "");

    if (res.status === 429 && attempt === 0) {
      await new Promise((r) => setTimeout(r, 1500));
      continue;
    }
    break;
  }

  if (lastStatus === 429) {
    throw new Error(
      `ENS subgraph rate-limited (HTTP 429). Retry shortly or pass --subgraph <url> / --subgraph-api-key <key> (THEGRAPH_API_KEY).`,
    );
  }
  throw new Error(
    `ENS subgraph request failed (HTTP ${lastStatus}): ${lastBody.slice(0, 200)}`,
  );
}

export async function discoverWalletNames(
  address: string,
  options: DiscoverWalletOptions = {},
): Promise<WalletDiscoveryResult> {
  const {
    subgraphUrl = DEFAULT_SUBGRAPH_URL,
    subgraphApiKey,
    includeExpired = false,
    includeSubnames = false,
    maxNames = 500,
    nowSec = Math.floor(Date.now() / 1000),
    fetchFn = fetch,
  } = options;

  const addr = address.toLowerCase();
  const found = new Set<string>();
  let skippedUnreadableLabels = 0;
  let skippedInvalidNames = 0;

  const pageSize = 100;
  let skip = 0;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (subgraphApiKey) {
    headers["Authorization"] = `Bearer ${subgraphApiKey}`;
  }

  const query = includeExpired ? WALLET_QUERY_ALL : WALLET_QUERY_ACTIVE;
  const minRegExpiry = String(Math.max(0, nowSec - GRACE_PERIOD_SECONDS));
  const minDomExpiry = String(nowSec);

  while (found.size < maxNames) {
    const variables = includeExpired
      ? { addr, first: pageSize, skip }
      : { addr, minRegExpiry, minDomExpiry, first: pageSize, skip };

    const json = await postSubgraphWithRetry(
      subgraphUrl,
      headers,
      JSON.stringify({ query, variables }),
      fetchFn,
    );

    if (json.errors?.length) {
      throw new Error(
        `ENS subgraph GraphQL error: ${json.errors.map((e) => e.message).join("; ")}`,
      );
    }

    const regs = json.data?.registrations ?? [];
    const wrapped = json.data?.wrapped ?? [];
    const controlled = json.data?.controlled ?? [];

    const consider = (rawName: string | null | undefined) => {
      const res = classifyCandidateName(rawName, includeSubnames);
      if (res.verdict === "unreadable") {
        skippedUnreadableLabels++;
      } else if (res.verdict === "invalid") {
        skippedInvalidNames++;
      } else if (res.verdict === "ok") {
        found.add(res.normalized);
      }
    };

    for (const reg of regs) {
      consider(reg.domain?.name);
    }
    for (const dom of wrapped) {
      consider(dom.name);
    }
    for (const dom of controlled) {
      consider(dom.name);
    }

    if (
      regs.length < pageSize &&
      wrapped.length < pageSize &&
      controlled.length < pageSize
    ) {
      break;
    }
    skip += pageSize;
  }

  return {
    address: addr,
    names: Array.from(found).slice(0, maxNames),
    skippedUnreadableLabels,
    skippedInvalidNames,
  };
}
