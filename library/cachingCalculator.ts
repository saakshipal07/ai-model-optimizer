import type { CacheOption } from "@/data/modelPrice";

type CachingInput = {
  requestsPerMonth: number;
  inputTokens: number;
  repeatedPrefixShare: number;
  inputPrice: number;
  cacheOption: CacheOption;
  cacheWriteTokensPerMonth?: number;
};

export function calculateCachingSavings(data: CachingInput) {
  const {
    requestsPerMonth,
    inputTokens,
    repeatedPrefixShare,
    inputPrice,
    cacheOption,
    cacheWriteTokensPerMonth,
  } = data;

  // Validate input
  if (
    requestsPerMonth < 0 ||
    inputTokens < 0 ||
    inputPrice < 0 ||
    repeatedPrefixShare < 0 ||
    repeatedPrefixShare > 100 ||
    (cacheWriteTokensPerMonth !== undefined &&
      cacheWriteTokensPerMonth < 0)
  ) {
    throw new Error("Invalid caching input");
  }

  // Cache-hit pricing is mandatory
  if (cacheOption.contextCachePrice  === undefined) {
    return {
      supported: false as const,
      reason: "Cache-hit pricing is unavailable.",
    };
  }

  const writeStatus = cacheOption.writeChargeStatus ?? "unknown";

  // A required write charge must have both price and volume
  if (
    writeStatus === "required" &&
    (
      cacheOption.cacheWritePrice === undefined ||
      cacheWriteTokensPerMonth === undefined
    )
  ) {
    return {
      supported: false as const,
      reason: "Required cache-write price or token volume is missing.",
    };
  }

  // Calculate token volumes
  const totalInputTokens =
    requestsPerMonth * inputTokens;

  // Assumption: every repeated-prefix token gets a cache hit
  const cacheEligibleTokens =
    totalInputTokens * repeatedPrefixShare / 100;

  const normalTokens =
    totalInputTokens - cacheEligibleTokens;

  // Normal input cost without caching
  const normalInputCost =
    totalInputTokens * inputPrice / 1_000_000;

  // Cost of non-cached tokens
  const normalTokenCost =
    normalTokens * inputPrice / 1_000_000;

  // Cost of cache-hit tokens
  const cacheReadCost =
    cacheEligibleTokens * cacheOption.contextCachePrice / 1_000_000;

  // Cache-write cost
  const cacheWriteCost =
    writeStatus === "required"
      ? (
          cacheWriteTokensPerMonth! *
          cacheOption.cacheWritePrice!
        ) / 1_000_000
      : 0;

  // Total optimized input cost
  const optimizedInputCost =
    normalTokenCost + cacheReadCost + cacheWriteCost;

  const cachingSavings =
    normalInputCost - optimizedInputCost;

  return {
    supported: true as const,

    totalInputTokens,
    cacheEligibleTokens,
    normalTokens,

    normalInputCost,
    normalTokenCost,
    cacheReadCost,
    cacheWriteCost,
    optimizedInputCost,

    cachingSavings: Math.max(0, cachingSavings),

    // Important: disclose incomplete write pricing
    writeCostIncluded: writeStatus === "required" ||
      writeStatus === "none",

    estimateType:
      writeStatus === "unknown"
        ? "read-only-estimate" as const
        : "complete-estimate" as const,

    note:
      writeStatus === "unknown"
        ? "Cache-write charges are not included because published write pricing is unavailable. Actual savings may be lower."
        : "Estimate based on the supplied published cache prices.",
  };
}