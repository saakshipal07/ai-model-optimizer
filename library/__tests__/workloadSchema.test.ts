import { describe, it, expect } from "vitest";
import { workloadSchema } from "../workloadSchema";

describe("workloadSchema", () => {
  const validWorkload = {
    workloads: [
      {
        taskType: "chat",
        provider: "OpenAI",
        model: "gpt-5.6",
        requestsPerMonth: 50000,
        inputTokens: 1000,
        outputTokens: 300,
        qualityRequirement: "medium",
        repeatedPrefixShare: 40,
        batchEligibleShare: 20,
        status: "active",
        inferredFields: [],
      },
    ],
  };

  it("accepts valid extracted workload data", () => {
    const result = workloadSchema.safeParse(validWorkload);

    expect(result.success).toBe(true);
  });

  it("accepts null values for fields that allow null", () => {
    const result = workloadSchema.safeParse({
      workloads: [
        {
          ...validWorkload.workloads[0],
          taskType: null,
          provider: null,
          model: null,
          requestsPerMonth: null,
          inputTokens: null,
          outputTokens: null,
          qualityRequirement: null,
          repeatedPrefixShare: null,
          batchEligibleShare: null,
          status: null,
        },
      ],
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid percentage values", () => {
    const result = workloadSchema.safeParse({
      workloads: [
        {
          ...validWorkload.workloads[0],
          repeatedPrefixShare: 150,
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects missing required fields", () => {
    const result = workloadSchema.safeParse({
      workloads: [
        {
          taskType: "chat",
          provider: "OpenAI",
        },
      ],
    });

    expect(result.success).toBe(false);
  });
});