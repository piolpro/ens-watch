import {
  createPublicClient,
  fallback,
  http,
  parseAbi,
  zeroAddress,
  type Address,
  type PublicClient,
} from "viem";
import { mainnet } from "viem/chains";
import { labelhash, namehash, normalize } from "viem/ens";
import type { EnsCheckResult, EnsStatus, FailOnLevel } from "./types.js";

export const ENS_REGISTRY_ADDRESS: Address =
  "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e";
export const ENS_BASE_REGISTRAR_ADDRESS: Address =
  "0x57f1887a8BF19b14fC0dF6Fd9B2acc9Af147eA85";
export const ENS_NAME_WRAPPER_ADDRESS: Address =
  "0xD4416b13d2b3a9aBae7AcD5D6C2BbDBE25686401";

export const GRACE_PERIOD_SECONDS = 90 * 24 * 60 * 60; // 7,776,000s (90 days)
export const SECONDS_PER_DAY = 86_400;

export const DEFAULT_RPC_URLS = [
  "https://ethereum-rpc.publicnode.com",
  "https://eth.drpc.org",
  "https://1rpc.io/eth",
];

const REGISTRY_ABI = parseAbi([
  "function owner(bytes32 node) view returns (address)",
]);

const BASE_REGISTRAR_ABI = parseAbi([
  "function nameExpires(uint256 id) view returns (uint256)",
  "function ownerOf(uint256 tokenId) view returns (address)",
]);

const NAME_WRAPPER_ABI = parseAbi([
  "function getData(uint256 id) view returns (address owner, uint32 fuses, uint64 expiry)",
]);

export function createEnsClient(rpcUrl?: string): {
  client: PublicClient;
  displayRpcUrl: string;
} {
  if (rpcUrl) {
    return {
      client: createPublicClient({
        chain: mainnet,
        transport: http(rpcUrl, { timeout: 15_000, retryCount: 2 }),
      }),
      displayRpcUrl: rpcUrl,
    };
  }

  return {
    client: createPublicClient({
      chain: mainnet,
      transport: fallback(
        DEFAULT_RPC_URLS.map((url) => http(url, { timeout: 12_000, retryCount: 1 })),
        { rank: false },
      ),
    }),
    displayRpcUrl: DEFAULT_RPC_URLS[0]!,
  };
}

export function isEth2ldName(normalizedName: string): boolean {
  const parts = normalizedName.split(".");
  return parts.length === 2 && parts[1] === "eth" && (parts[0]?.length ?? 0) > 0;
}

export function roundDays(seconds: number): number {
  return Math.round((seconds / SECONDS_PER_DAY) * 10) / 10;
}

export interface ClassifyParams {
  expiresTimestamp: number | null;
  nowSec: number;
  warnDays: number;
  isEth2ld: boolean;
  owner: string | null;
}

export interface Classification {
  status: EnsStatus;
  expiresAt: string | null;
  daysRemaining: number | null;
  graceEndsAt: string | null;
  graceEndsTimestamp: number | null;
  graceDaysRemaining: number | null;
}

export function classifyExpiry(params: ClassifyParams): Classification {
  const { expiresTimestamp, nowSec, warnDays, isEth2ld, owner } = params;

  if (expiresTimestamp === null || expiresTimestamp === 0) {
    if (isEth2ld) {
      return {
        status: "unregistered",
        expiresAt: null,
        daysRemaining: null,
        graceEndsAt: null,
        graceEndsTimestamp: null,
        graceDaysRemaining: null,
      };
    }
    return {
      status: owner ? "no-expiry" : "unregistered",
      expiresAt: null,
      daysRemaining: null,
      graceEndsAt: null,
      graceEndsTimestamp: null,
      graceDaysRemaining: null,
    };
  }

  const expiresAt = new Date(expiresTimestamp * 1000).toISOString();
  const diffSec = expiresTimestamp - nowSec;
  const daysRemaining = roundDays(diffSec);

  const graceEndsTimestamp = isEth2ld
    ? expiresTimestamp + GRACE_PERIOD_SECONDS
    : null;
  const graceEndsAt =
    graceEndsTimestamp !== null
      ? new Date(graceEndsTimestamp * 1000).toISOString()
      : null;

  if (diffSec <= 0) {
    if (isEth2ld && graceEndsTimestamp !== null && nowSec < graceEndsTimestamp) {
      return {
        status: "grace",
        expiresAt,
        daysRemaining,
        graceEndsAt,
        graceEndsTimestamp,
        graceDaysRemaining: roundDays(graceEndsTimestamp - nowSec),
      };
    }
    return {
      status: "expired",
      expiresAt,
      daysRemaining,
      graceEndsAt,
      graceEndsTimestamp,
      graceDaysRemaining: isEth2ld ? 0 : null,
    };
  }

  const status: EnsStatus =
    diffSec <= warnDays * SECONDS_PER_DAY ? "expiring" : "ok";

  return {
    status,
    expiresAt,
    daysRemaining,
    graceEndsAt,
    graceEndsTimestamp,
    graceDaysRemaining: null,
  };
}

export function shouldAlert(status: EnsStatus, failOn: FailOnLevel): boolean {
  switch (failOn) {
    case "never":
      return false;
    case "expired":
      return status === "expired";
    case "grace":
      return status === "expired" || status === "grace";
    case "expiring":
      return status === "expired" || status === "grace" || status === "expiring";
  }
}

const STATUS_PRIORITY: Record<EnsStatus, number> = {
  expired: 0,
  grace: 1,
  expiring: 2,
  error: 3,
  unregistered: 4,
  ok: 5,
  "no-expiry": 6,
};

export function sortResults(results: EnsCheckResult[]): EnsCheckResult[] {
  return [...results].sort((a, b) => {
    const pDiff = STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status];
    if (pDiff !== 0) return pDiff;
    const ta = a.expiresTimestamp ?? Number.MAX_SAFE_INTEGER;
    const tb = b.expiresTimestamp ?? Number.MAX_SAFE_INTEGER;
    if (ta !== tb) return ta - tb;
    return a.normalizedName.localeCompare(b.normalizedName);
  });
}

export interface CheckNameInput {
  name: string;
  source?: string;
}

export interface CheckNamesOptions {
  client: PublicClient;
  warnDays: number;
  nowSec?: number;
  batchSize?: number;
}

function cleanAddr(addr: unknown): string | null {
  if (typeof addr !== "string") return null;
  if (addr.toLowerCase() === zeroAddress) return null;
  return addr;
}

export async function checkNames(
  inputs: CheckNameInput[],
  options: CheckNamesOptions,
): Promise<EnsCheckResult[]> {
  const { client, warnDays, batchSize = 40 } = options;
  const nowSec = options.nowSec ?? Math.floor(Date.now() / 1000);

  const results: EnsCheckResult[] = [];
  const validItems: Array<{
    raw: string;
    normalized: string;
    isEth2ld: boolean;
    label: string | null;
    node: `0x${string}`;
    source?: string;
  }> = [];
  const seen = new Set<string>();

  for (const input of inputs) {
    const trimmed = input.name.trim();
    if (!trimmed) continue;
    try {
      const normalized = normalize(trimmed);
      if (seen.has(normalized)) continue;
      seen.add(normalized);

      const is2ld = isEth2ldName(normalized);
      const label = is2ld ? normalized.slice(0, -4) : null;
      validItems.push({
        raw: trimmed,
        normalized,
        isEth2ld: is2ld,
        label,
        node: namehash(normalized),
        source: input.source,
      });
    } catch (err) {
      results.push({
        name: trimmed,
        normalizedName: trimmed,
        status: "error",
        isEth2ld: false,
        wrapped: false,
        owner: null,
        registrant: null,
        expiresAt: null,
        expiresTimestamp: null,
        daysRemaining: null,
        graceEndsAt: null,
        graceEndsTimestamp: null,
        graceDaysRemaining: null,
        fuses: null,
        source: input.source,
        error: `Invalid ENS name: ${err instanceof Error ? err.message : String(err)}`,
      });
    }
  }

  for (let i = 0; i < validItems.length; i += batchSize) {
    const chunk = validItems.slice(i, i + batchSize);

    // Build multicall array:
    // For each item:
    //   0: Registry.owner(node)
    //   1: NameWrapper.getData(uint256(node))
    //   if isEth2ld:
    //     2: BaseRegistrar.nameExpires(uint256(labelhash(label)))
    //     3: BaseRegistrar.ownerOf(uint256(labelhash(label)))
    const contracts: Array<{
      address: Address;
      abi: typeof REGISTRY_ABI | typeof NAME_WRAPPER_ABI | typeof BASE_REGISTRAR_ABI;
      functionName: string;
      args: readonly unknown[];
    }> = [];
    const offsets: number[] = [];

    for (const item of chunk) {
      offsets.push(contracts.length);
      contracts.push({
        address: ENS_REGISTRY_ADDRESS,
        abi: REGISTRY_ABI,
        functionName: "owner",
        args: [item.node],
      });
      contracts.push({
        address: ENS_NAME_WRAPPER_ADDRESS,
        abi: NAME_WRAPPER_ABI,
        functionName: "getData",
        args: [BigInt(item.node)],
      });
      if (item.isEth2ld && item.label !== null) {
        const tokenId = BigInt(labelhash(item.label));
        contracts.push({
          address: ENS_BASE_REGISTRAR_ADDRESS,
          abi: BASE_REGISTRAR_ABI,
          functionName: "nameExpires",
          args: [tokenId],
        });
        contracts.push({
          address: ENS_BASE_REGISTRAR_ADDRESS,
          abi: BASE_REGISTRAR_ABI,
          functionName: "ownerOf",
          args: [tokenId],
        });
      }
    }

    const responses = (await client.multicall({
      contracts: contracts as never,
      allowFailure: true,
    })) as Array<
      | { status: "success"; result: unknown }
      | { status: "failure"; error: Error }
    >;

    for (let j = 0; j < chunk.length; j++) {
      const item = chunk[j]!;
      const base = offsets[j]!;

      const regRes = responses[base];
      const wrapRes = responses[base + 1];
      const expRes = item.isEth2ld ? responses[base + 2] : undefined;
      const baseOwnerRes = item.isEth2ld ? responses[base + 3] : undefined;

      if (item.isEth2ld && expRes?.status === "failure") {
        results.push({
          name: item.raw,
          normalizedName: item.normalized,
          status: "error",
          isEth2ld: true,
          wrapped: false,
          owner: null,
          registrant: null,
          expiresAt: null,
          expiresTimestamp: null,
          daysRemaining: null,
          graceEndsAt: null,
          graceEndsTimestamp: null,
          graceDaysRemaining: null,
          fuses: null,
          source: item.source,
          error: `RPC call failed: ${expRes.error?.message ?? "nameExpires reverted"}`,
        });
        continue;
      }

      const registryOwner =
        regRes?.status === "success" ? cleanAddr(regRes.result) : null;

      let wrapperOwner: string | null = null;
      let wrapperFuses: number | null = null;
      let wrapperExpiry = 0;
      if (wrapRes?.status === "success" && Array.isArray(wrapRes.result)) {
        const [wOwner, wFuses, wExp] = wrapRes.result as [string, number, bigint];
        wrapperOwner = cleanAddr(wOwner);
        wrapperFuses = Number(wFuses);
        wrapperExpiry = Number(wExp);
      }

      const baseRegistrarOwner =
        baseOwnerRes?.status === "success"
          ? cleanAddr(baseOwnerRes.result)
          : null;

      const wrapped =
        registryOwner?.toLowerCase() === ENS_NAME_WRAPPER_ADDRESS.toLowerCase() ||
        baseRegistrarOwner?.toLowerCase() ===
          ENS_NAME_WRAPPER_ADDRESS.toLowerCase() ||
        wrapperOwner !== null;

      const owner = wrapped
        ? wrapperOwner
        : baseRegistrarOwner ?? registryOwner;

      const registrant = item.isEth2ld
        ? wrapped
          ? wrapperOwner
          : baseRegistrarOwner
        : owner;

      let expiresTimestamp: number | null = null;
      if (item.isEth2ld) {
        const rawExp =
          expRes?.status === "success" ? Number(expRes.result as bigint) : 0;
        expiresTimestamp = rawExp > 0 ? rawExp : null;
      } else if (wrapped && wrapperExpiry > 0) {
        expiresTimestamp = wrapperExpiry;
      }

      const classification = classifyExpiry({
        expiresTimestamp,
        nowSec,
        warnDays,
        isEth2ld: item.isEth2ld,
        owner,
      });

      results.push({
        name: item.raw,
        normalizedName: item.normalized,
        status: classification.status,
        isEth2ld: item.isEth2ld,
        wrapped,
        owner,
        registrant,
        expiresAt: classification.expiresAt,
        expiresTimestamp,
        daysRemaining: classification.daysRemaining,
        graceEndsAt: classification.graceEndsAt,
        graceEndsTimestamp: classification.graceEndsTimestamp,
        graceDaysRemaining: classification.graceDaysRemaining,
        fuses: wrapped ? wrapperFuses : null,
        source: item.source,
      });
    }
  }

  return sortResults(results);
}
