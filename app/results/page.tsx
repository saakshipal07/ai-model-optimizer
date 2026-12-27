
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {ArrowLeft,TrendingDown,DollarSign,Cpu,Clock,Lock, Layers,GitBranch} from "lucide-react";

import { modelPricing } from "@/data/modelPrice";
import { calculateCachingSavings } from "@/library/cachingCalculator";
import LeadCapture from "@/components/Results/LeadCapture";
import { calculateDowngradeSummary } from "@/library/optimizationSummary";


//  ---------types-------------

type CalculationResult = {
  id: number;
  provider: string;
  model: string;
  requestsPerMonth: string | number;
  inputTokens: string | number;
  outputTokens: string | number;
  taskType: string;
  inputCost: number;
  outputCost: number;
  totalCost: number;
  status: string;
  qualityRequirement?: string;

  // *************caching filed ******************
  repeatedPrefixShare?: string | number;
  cacheWriteTokensPerMonth?: string | number;
  batchEligibleShare?: string | number;
};

type Recommendation = {
  id: string;
  name: string;
  provider: string;
  monthlyCost: number;
  savings: number;
  tier: string;
};

const tierRank: Record<string, number> = {
  flagship: 1,
  "mid-tier": 2,
  smallest: 3,
};

// RESULT PAGE
export default function Result() {
  const [results, setResults] = useState<CalculationResult[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const handleShareReport = async () => {
  try {
    const results = JSON.parse(
      localStorage.getItem("calculateResults") || "[]"
    );

    if (!results.length) {
      alert("No results available to share.");
      return;
    }

    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ results }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to create report.");
    }

    const reportUrl = `${window.location.origin}/report/${data.reportId}`;

    await navigator.clipboard.writeText(reportUrl);

    alert("Report link copied successfully!");
  } catch (error) {
    console.error("Share report error:", error);
    alert(
      error instanceof Error
        ? error.message
        : "Unable to share report."
    );
  }
};


  // save Result loaded here
  useEffect(() => {
    try {
      const savedResults = localStorage.getItem("calculateResults");

      if (savedResults) {
        //eslint-disable-next-line react-hooks/set-state-in-effect
        setResults(JSON.parse(savedResults));
      }
    } catch (error) {
      console.error("Unable to load results:", error);
    } finally {
      setLoading(false);
    }
  }, []);

      //------------------- formate currency-----------
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);
// --------------finding model using casesensitivity--------
const findPricingModel = (modelName: string) => {
  const normalize = (value: string) =>
    value.trim().toLowerCase();

  return modelPricing.find(
    (model) =>
      normalize(String(model.id)) === normalize(modelName) ||
      normalize(model.name) === normalize(modelName)
  );
};

  
  // current cost
  const totalMonthlyCost = results.reduce(
    (total, item) => total + Number(item.totalCost || 0),
    0
  );

  const totalInputCost = results.reduce(
    (total, item) => total + Number(item.inputCost || 0),
    0
  );

  const totalOutputCost = results.reduce(
    (total, item) => total + Number(item.outputCost || 0),
    0
  );

  const annualCost = totalMonthlyCost * 12;

  
  //  caching calculation

  const cachingResults = results.map((workload) => {
    const selectedModel = findPricingModel(workload.model)

    const cacheOption = selectedModel?.caching?.find(
      (option) => option.contextCachePrice !== undefined
    );

    console.log("Selected model:",selectedModel);
    console.log("Caching data:",selectedModel?.caching)
    console.log("CacheOption:",cacheOption)


    if (!selectedModel || !cacheOption) {
      return {
        workloadId: workload.id,
        supported: false as const,
        reason: "Cache-hit pricing unavailable for this model.",
      };
    }

    if (workload.repeatedPrefixShare === undefined) {
      return {
        workloadId: workload.id,
        supported: false as const,
        reason: "Repeated prefix percentage is missing from your workload.",
      };
    }

    const result = calculateCachingSavings({
      requestsPerMonth: Number(workload.requestsPerMonth),
      inputTokens: Number(workload.inputTokens),
      repeatedPrefixShare: Number(workload.repeatedPrefixShare),
      inputPrice: selectedModel.inputPrice,
      cacheOption,
      cacheWriteTokensPerMonth:
        workload.cacheWriteTokensPerMonth === undefined
          ? undefined
          : Number(workload.cacheWriteTokensPerMonth),
    });

    return {
      workloadId: workload.id,
      ...result,
    };
  });

  
  // MODEL RECOMMENDATIONS
 
  const getRecommendations = (
    workload: CalculationResult
  ): Recommendation[] => {
    const currentModel = findPricingModel(workload.model)

    if (!currentModel || !currentModel.tier) return [];

    const currentTierRank = tierRank[currentModel.tier];

    if (!currentTierRank) return [];

    const requests = Number(workload.requestsPerMonth);
    const inputTokens = Number(workload.inputTokens);
    const outputTokens = Number(workload.outputTokens);

    const currentCost =
      (requests * inputTokens * currentModel.inputPrice) / 1_000_000 +
      (requests * outputTokens * currentModel.outputPrice) / 1_000_000;

    let allowedTiers: string[];

    if (workload.qualityRequirement === "must stay frontier") {
      allowedTiers = ["flagship"];
    } else if (
      workload.qualityRequirement === "good enough is fine"
    ) {
      allowedTiers = ["mid-tier", "smallest"];
    } else if (
      workload.qualityRequirement === "cheapest that works"
    ) {
      allowedTiers = ["smallest"];
    } else {
      allowedTiers = ["flagship", "mid-tier", "smallest"];
    }

    return modelPricing
      .filter((model) => {
        const candidateRank = tierRank[model.tier];

        return (
          model.id !== currentModel.id &&
          model.provider === workload.provider &&
          model.status === "active" &&
          allowedTiers.includes(model.tier) &&
          candidateRank >= currentTierRank
        );
      })
      .map((model) => {
        const monthlyCost =
          (requests * inputTokens * model.inputPrice) / 1_000_000 +
          (requests * outputTokens * model.outputPrice) / 1_000_000;

        return {
          id: model.id,
          name: model.name,
          provider: model.provider,
          monthlyCost,
          savings: currentCost - monthlyCost,
          tier: model.tier,
        };
      })
      .filter((model) => model.savings > 0)
      .sort((a, b) => a.monthlyCost - b.monthlyCost)
      .slice(0, 3);
  };

 
// ------------------optimised cost---------------
  const workloadRecommendations = results.map((item) => ({
    workload: item,
    recommendations: getRecommendations(item),
  }));

  

  const downgradeSummary = calculateDowngradeSummary(
  totalMonthlyCost,
  workloadRecommendations.map((item) => item.workload),
  workloadRecommendations.map((item) => item.recommendations)
);

const {
  optimizedMonthlyCost,
  monthlySavings: downgradeSavings,
  annualSavings,
} = downgradeSummary;

 
  // LOADING
 

  if (loading) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white flex items-center justify-center">
        Loading your results...
      </main>
    );
  }

 
  // EMPTY RESULTS
 

  if (results.length === 0) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center gap-5 px-5">
        <h1 className="text-2xl font-semibold">
          No results found
        </h1>

        <p className="text-gray-400 text-center">
          Please analyse your workload first.
        </p>

        <button
          onClick={() => router.push("/analyse")}
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Go to Analyzer
        </button>
      </main>
    );
  }

 
  // MAIN PAGE
  

  return (
    <main className="min-h-screen bg-[#09090b] text-white px-5 py-8 md:px-12">

      {/* HEADER */}

      <header className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/analyse")}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
          >
            <ArrowLeft size={20} />
          </button>

          <h1 className="text-xl font-semibold">
            AI Model Optimizer
          </h1>
        </div>
        
       <div className='flex gap-5'>

       <button
          onClick={handleShareReport}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
         >
           Share Report
               </button>
       
        <button
          onClick={() => router.push("/analyse")}
          className="border border-white/20 px-4 py-2 rounded-lg text-sm hover:bg-white/10"
        >
          Edit Workload
        </button>
        </div>

      </header>

      {/* PAGE HEADING */}

      <section className="mb-8">
        <p className="text-sm text-green-400 mb-2">
          Analysis completed
        </p>

        <h1 className="text-3xl font-bold">
          Your AI Cost Analysis
        </h1>

        <p className="text-gray-400 mt-2">
          Review your current spending and available model
          optimization opportunities.
        </p>
      </section>

      {/* CURRENT COST OVERVIEW */}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-12">

        <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
          <DollarSign className="text-green-400 mb-3" />
          <p className="text-gray-400 text-sm">Monthly AI Cost</p>
          <h2 className="text-2xl font-bold mt-2">
            {formatCurrency(totalMonthlyCost)}
          </h2>
        </div>

        <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
          <TrendingDown className="text-blue-400 mb-3" />
          <p className="text-gray-400 text-sm">Annual AI Cost</p>
          <h2 className="text-2xl font-bold mt-2">
            {formatCurrency(annualCost)}
          </h2>
        </div>

        <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
          <Cpu className="text-purple-400 mb-3" />
          <p className="text-gray-400 text-sm">Input Token Cost</p>
          <h2 className="text-2xl font-bold mt-2">
            {formatCurrency(totalInputCost)}
          </h2>
        </div>

        <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
          <DollarSign className="text-orange-400 mb-3" />
          <p className="text-gray-400 text-sm">Output Token Cost</p>
          <h2 className="text-2xl font-bold mt-2">
            {formatCurrency(totalOutputCost)}
          </h2>
        </div>

      </section>

      {/* WORKLOAD BREAKDOWN */}

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-5">
          Workload Breakdown
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-187.5 text-sm text-left">
            <thead className="bg-[#18181b] text-gray-400">
              <tr>
                <th className="p-4">Provider</th>
                <th className="p-4">Model</th>
                <th className="p-4">Status</th>
                <th className="p-4">Task Type</th>
                <th className="p-4">Input Cost</th>
                <th className="p-4">Output Cost</th>
                <th className="p-4">Total Cost</th>
              </tr>
            </thead>

            <tbody>
              {results.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-white/10"
                >
                  <td className="p-4">{item.provider}</td>
                  <td className="p-4">{item.model}</td>

                  <td className="p-4">
                    <span className="px-2 py-1 rounded-md bg-white/10 text-xs">
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">{item.taskType}</td>

                  <td className="p-4">
                    {formatCurrency(item.inputCost)}
                  </td>

                  <td className="p-4">
                    {formatCurrency(item.outputCost)}
                  </td>

                  <td className="p-4 font-semibold">
                    {formatCurrency(item.totalCost)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* MODEL RECOMMENDATIONS */}

      <section className="mb-12">
        <h2 className="text-xl font-semibold">
          Model Optimization Opportunities
        </h2>

        <p className="text-gray-400 text-sm mt-2 mb-5">
          Cheaper active models from the same provider, subject to
          your selected quality requirement.
        </p>

        <div className="space-y-5">
          {workloadRecommendations.map(
            ({ workload, recommendations }) => (
              <div
                key={workload.id}
                className="bg-[#18181b] border border-white/10 rounded-xl p-5"
              >
                <div className="flex flex-wrap justify-between gap-3 mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">
                      {workload.provider}
                    </p>

                    <h3 className="font-semibold">
                      Current model: {workload.model}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-300">
                    Current cost: {formatCurrency(workload.totalCost)}
                  </p>
                </div>

                {recommendations.length > 0 ? (
                  <div className="space-y-3">
                    {recommendations.map((recommendation, index) => (
                      <div
                        key={recommendation.id}
                        className="border border-white/10 rounded-lg p-4 flex flex-wrap justify-between gap-3"
                      >
                        <div>
                          <p className="font-medium">
                            {index + 1}. {recommendation.name}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            {recommendation.tier} model
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold">
                            {formatCurrency(recommendation.monthlyCost)}
                            <span className="text-gray-400 text-xs">
                              {" "}/month
                            </span>
                          </p>

                          <p className="text-green-400 text-sm">
                            Save {formatCurrency(recommendation.savings)}
                            /month
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">
                    No cheaper eligible active model was found for
                    this workload. Keeping the current model is the
                    recommendation.
                  </p>
                )}
              </div>
            )
          )}
        </div>
      </section>

      {/* PROMPT CACHING OPTIMIZATION */}

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-2">
          Prompt Caching Optimization
        </h2>

        <p className="text-gray-400 text-sm mb-5">
          Estimated savings from reusing repeated prompt prefixes,
          based on available published caching prices.
        </p>

        <div className="space-y-4">
          {cachingResults.map((item) =>{
            console.log("caching result item is here:", item)
    
          return(
            

            <div
              key={item.workloadId}
              className="bg-[#18181b] border border-white/10 rounded-xl p-5"
            >
              {item.supported ? (
                <>
                  <h3 className="font-semibold mb-4">
                    Caching Cost Breakdown
                  </h3>

                  <div className="space-y-3 text-sm">

                    <div className="flex justify-between gap-3">
                      <span className="text-gray-400">
                        Current input cost
                      </span>

                      <span>
                        {formatCurrency(item.normalInputCost)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-gray-400">
                        Cache read cost
                      </span>

                      <span>
                        {formatCurrency(item.cacheReadCost)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-gray-400">
                        Cache write cost
                      </span>

                      <span>
                        {formatCurrency(item.cacheWriteCost)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3 border-t border-white/10 pt-3">
                      <span>Optimized input cost</span>

                      <span className="font-semibold">
                        {formatCurrency(item.optimizedInputCost)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3 text-green-400 font-semibold">
                      <span>Estimated monthly savings</span>

                      <span>
                        {formatCurrency(item.cachingSavings)}
                      </span>
                    </div>

                    {item.estimateType=== "read-only-estimate" &&  (<p className="text-yellow-400 text-xs mt-3" >
                      {item.note}
                    </p>)}

                    {item.cachingSavings < 0 && (
                      <p className="text-yellow-400 text-xs">
                        Caching increases the estimated cost under
                        these assumptions.
                      </p>
                    )}

                    <p className="text-gray-500 text-xs pt-2">
                      Scenario estimate assumes all eligible repeated
                      prefix tokens result in cache hits. Actual results
                      depend on provider caching behavior.
                    </p>

                  </div>
                </>
              ) : (
                <div>
                  <h3 className="font-semibold mb-2">
                    Caching unavailable
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {item.reason}
                  </p>
                </div>
              )}
            </div>
          )
        })}
          
        </div>
      </section>

      {/* Estimated Optimization Savings */}

      <section className="bg-[#18181b] border border-green-500/20 rounded-xl p-6 mb-12">
        <h2 className="text-xl font-semibold mb-2">
          Estimated Optimization Savings
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Savings from the cheapest eligible model alternative
          for each workload. Prompt caching is displayed separately
          and is not added to this total yet.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <p className="text-gray-400 text-sm">
              Current monthly cost
            </p>

            <h3 className="text-2xl font-bold mt-2">
              {formatCurrency(totalMonthlyCost)}
            </h3>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Estimated optimized cost
            </p>

            <h3 className="text-2xl font-bold mt-2">
              {formatCurrency(optimizedMonthlyCost)}
            </h3>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Monthly model downgrade savings
            </p>

            <h3 className="text-2xl font-bold text-green-400 mt-2">
              {formatCurrency(downgradeSavings)}
            </h3>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-gray-400 text-sm">
            Estimated annual model downgrade savings
          </p>

          <h3 className="text-2xl font-bold text-green-400 mt-1">
            {formatCurrency(annualSavings)}
          </h3>
        </div>
      </section>

      <LeadCapture/>
      {/* OTHER OPTIMIZATION LEVERS */}

<section className="mb-12">
  <h2 className="text-xl font-semibold mb-2">
    Other Optimization Levers
  </h2>

  <p className="text-gray-400 text-sm mb-5">
    Additional opportunities that can reduce AI infrastructure costs.
    Availability depends on provider pricing and workload requirements.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

    {/* PROMPT CACHING */}
    <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
      <Lock className="text-blue-400 mb-3" />

      <h3 className="font-semibold">Prompt Caching</h3>

      <p className="text-gray-400 text-sm mt-2">
        Reuse repeated prompt prefixes to potentially reduce input token costs.
      </p>

      <p className="text-xs mt-4 text-blue-400">
        {cachingResults.some((item) => item.supported)
          ? "Available for supported models"
          : "No verified cache pricing available"}
      </p>
    </div>

    {/* BATCH PROCESSING */}
    <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
      <Layers className="text-purple-400 mb-3" />

      <h3 className="font-semibold">Batch Processing</h3>

      <p className="text-gray-400 text-sm mt-2">
        Process requests that can tolerate up to 24 hours of delay.
      </p>

      <div className="mt-4 space-y-2">
        {results.map((item) => (
          <div key={item.id} className="text-xs text-gray-400">
            {item.model}:{" "}
            {item.batchEligibleShare !== undefined &&
            item.batchEligibleShare !== ""
              ? `${Number(item.batchEligibleShare)}% eligible`
              : "Eligibility data unavailable"}
          </div>
        ))}
      </div>

      <p className="text-yellow-400 text-xs mt-3">
        Pricing calculation not implemented
      </p>
    </div>

    {/* INTELLIGENT ROUTING */}
    <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
      <GitBranch className="text-orange-400 mb-3" />

      <h3 className="font-semibold">Intelligent Routing</h3>

      <p className="text-gray-400 text-sm mt-2">
        Select models based on workload type, quality requirements,
        and estimated cost.
      </p>

      <p className="text-yellow-400 text-xs mt-4">
        Routing strategy planned — automatic routing not implemented
      </p>
    </div>

    {/* COMMITTED CAPACITY */}
    <div className="bg-[#18181b] border border-white/10 p-5 rounded-xl">
      <Clock className="text-green-400 mb-3" />

      <h3 className="font-semibold">Committed Capacity</h3>

      <p className="text-gray-400 text-sm mt-2">
        The assignment specifies an illustrative flat 20% discount
        for committed capacity.
      </p>

      <p className="text-yellow-400 text-xs mt-4">
        Illustrative assumption — not included in savings
      </p>
    </div>

  </div>
</section>

      {/* NEXT STEP */}

      <section className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/10 pt-8">

        <div>
          <h2 className="text-lg font-semibold">
            Want to update your workload?
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            Change your workload inputs and run the analysis again.
          </p>
        </div>

        <button
          onClick={() => router.push("/analyse")}
          className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200"
        >
          Edit Workload
        </button>

      </section>

    </main>
  );
}