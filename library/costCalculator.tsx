type CostInput = {
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  inputPrice: number;
  outputPrice: number;
  status: string;
};

export function calculateWorkloadCost(data: CostInput) {
  const values = [
    data.requestsPerMonth,
    data.inputTokens,
    data.outputTokens,
    data.inputPrice,
    data.outputPrice,
  ];

  if (!values.every(Number.isFinite)) {
    throw new Error("Cost inputs must be valid numbers");
  }

  if (values.some((value) => value < 0)) {
    throw new Error("Cost inputs cannot be negative");
  }

  const totalInputTokens =
    data.requestsPerMonth * data.inputTokens;

  const totalOutputTokens =
    data.requestsPerMonth * data.outputTokens;

  const inputCost =
    (totalInputTokens * data.inputPrice) / 1_000_000;

  const outputCost =
    (totalOutputTokens * data.outputPrice) / 1_000_000;

  const totalCost = inputCost + outputCost;

  return {
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    totalCost,
  };
}