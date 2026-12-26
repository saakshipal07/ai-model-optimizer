import { z } from "zod";

export const workloadSchema = z.object({
  workloads: z.array(
    z.object({
      taskType: z.string().nullable(),
      provider: z.string().nullable(),
      model: z.string().nullable(),

      requestsPerMonth: z.number().int().positive().nullable(),
      inputTokens: z.number().int().nonnegative().nullable(),
      outputTokens: z.number().int().nonnegative().nullable(),

      qualityRequirement: z.string().nullable(),

      repeatedPrefixShare: z.number().min(0).max(100).nullable(),
      batchEligibleShare: z.number().min(0).max(100).nullable(),

      status: z.string().nullable(),

      inferredFields: z.array(z.string()),
    })
  ).min(1).max(20),
});

export type ExtractedWorkload = z.infer<typeof workloadSchema>;