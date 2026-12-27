type WorkloadCost = {
  totalCost: number;
};

type RecommendationCost = {
  monthlyCost: number;
};

export function calculateDowngradeSummary(
  currentMonthlyCost: number,
  workloads: WorkloadCost[],
  recommendations: RecommendationCost[][]
) {
  const optimizedMonthlyCost = workloads.reduce(
    (total, workload, index) => {
      // Only the first (cheapest) recommendation is selected.
      const selectedRecommendation = recommendations[index]?.[0];

      return (
        total +
        (selectedRecommendation
          ? selectedRecommendation.monthlyCost
          : workload.totalCost)
      );
    },
    0
  );

  const monthlySavings = Math.max(
    0,
    currentMonthlyCost - optimizedMonthlyCost
  );

  return {
    optimizedMonthlyCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
  };
}