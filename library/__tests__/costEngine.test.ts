import { describe, it, expect } from "vitest";
import { calculateWorkloadCost } from "../costCalculator";
import { calculateDowngradeSummary } from "../optimizationSummary";

describe("calculateWorkloadCost", () => {
  const sampleInput = {
    requestsPerMonth: 1000,
    inputTokens: 1000,
    outputTokens: 500,
    inputPrice: 2,
    outputPrice: 8,
    status: "active",
  };
  describe("Optimization savings", () => {
  it("counts only one recommendation per workload and does not double-count alternatives", () => {
    const result = calculateDowngradeSummary(
      100,
      [{ totalCost: 100 }],
      [
        [
          { monthlyCost: 60 },
          { monthlyCost: 40 },
          { monthlyCost: 20 },
        ],
      ]
    );

    expect(result.optimizedMonthlyCost).toBe(60);
    expect(result.monthlySavings).toBe(40);
    expect(result.annualSavings).toBe(480);
  });
});

  it("calculates total input and output tokens", () => {
    const result = calculateWorkloadCost(sampleInput);

    expect(result.totalInputTokens).toBe(1_000_000);
    expect(result.totalOutputTokens).toBe(500_000);
  });

  it("calculates input token cost correctly", () => {
    const result = calculateWorkloadCost(sampleInput);

    expect(result.inputCost).toBe(2);
  });

  it("calculates output token cost correctly", () => {
    const result = calculateWorkloadCost(sampleInput);

    expect(result.outputCost).toBe(4);
  });

  it("calculates total workload cost correctly", () => {
    const result = calculateWorkloadCost(sampleInput);

    expect(result.totalCost).toBe(6);
  });

  it("returns zero cost when requests are zero", () => {
    const result = calculateWorkloadCost({
      ...sampleInput,
      requestsPerMonth: 0,
    });

    expect(result.totalCost).toBe(0);
  });

  it("handles large workloads", () => {
    const result = calculateWorkloadCost({
      ...sampleInput,
      requestsPerMonth: 1_000_000,
    });

    expect(result.totalInputTokens).toBe(1_000_000_000);
    expect(result.totalCost).toBe(6000);
  });

  it("rejects negative input values", () => {
    expect(() =>
      calculateWorkloadCost({
        ...sampleInput,
        inputTokens: -100,
      })
    ).toThrow("Cost inputs cannot be negative");
  });

  it("rejects invalid numeric values", () => {
    expect(() =>
      calculateWorkloadCost({
        ...sampleInput,
        inputPrice: NaN,
      })
    ).toThrow("Cost inputs must be valid numbers");
  });
});