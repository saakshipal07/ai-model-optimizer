"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, DollarSign,TrendingUp,Cpu,Coins, Activity,} from "lucide-react";
import { modelPricing } from "@/data/modelPrice";



type CalculationResult = {
  id: number;
  provider: string;
  model: string;
  requestsPerMonth: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  inputCost: number;
  outputCost: number;
  totalCost: number;
  status:string
};

export default function Result() {
   
  const [results, setResults] = useState<CalculationResult[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Get saved calculation results
  useEffect(() => {
    try {
      const savedResults = localStorage.getItem("calculateResults");
      console.log(savedResults)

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

  // Calculate total costs
  const totalMonthlyCost = results.reduce(
    (total, item) => total + item.totalCost,
    0
  );

  const totalInputCost = results.reduce(
    (total, item) => total + item.inputCost,
    0
  );

  const totalOutputCost = results.reduce(
    (total, item) => total + item.outputCost,
    0
  );

  const annualCost = totalMonthlyCost * 12;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white flex items-center justify-center">
        Loading results...
      </main>
    );
  }

  if (results.length === 0) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center px-6">
        <Activity size={40} className="text-gray-500 mb-4" />

        <h1 className="text-2xl font-semibold">
          No results found
        </h1>

        <p className="text-gray-400 mt-2 text-center">
          Please submit your workload information to calculate your AI costs.
        </p>

        <button
          onClick={() => router.push("/analyse")}
          className="mt-6 rounded-lg bg-white text-black px-5 py-3 font-medium hover:bg-gray-200"
        >
          Go to Analyzer
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-white px-5 py-8 md:px-12">

      {/* Header */}
      <header className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-2xl font-bold">
            AI Model Optimizer
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Your AI cost analysis
          </p>
        </div>

        <button
          onClick={() => router.push("/analyse")}
          className="flex items-center gap-2 border border-gray-700 rounded-lg px-4 py-2 text-sm hover:bg-gray-800"
        >
          <ArrowLeft size={16} />
          Edit Workload
        </button>
      </header>

      {/* Page Heading */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold">
          Analysis Overview
        </h2>

        <p className="text-gray-400 mt-2">
         ` Heres a breakdown of your current monthly AI spending.`
        </p>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="bg-[#18181b] border border-gray-800 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-sm">Monthly AI Cost</p>
            <DollarSign className="text-blue-400" size={20} />
          </div>

          <h3 className="text-3xl font-bold mt-4">
            {formatCurrency(totalMonthlyCost)}
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            Current estimated spending
          </p>
        </div>

        <div className="bg-[#18181b] border border-gray-800 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-sm">Annual AI Cost</p>
            <TrendingUp className="text-purple-400" size={20} />
          </div>

          <h3 className="text-3xl font-bold mt-4">
            {formatCurrency(annualCost)}
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            Projected yearly spending
          </p>
        </div>

        <div className="bg-[#18181b] border border-gray-800 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-sm">Input Token Cost</p>
            <Cpu className="text-green-400" size={20} />
          </div>

          <h3 className="text-3xl font-bold mt-4">
            {formatCurrency(totalInputCost)}
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            Total input processing cost
          </p>
        </div>

        <div className="bg-[#18181b] border border-gray-800 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-sm">Output Token Cost</p>
            <Coins className="text-orange-400" size={20} />
          </div>

          <h3 className="text-3xl font-bold mt-4">
            {formatCurrency(totalOutputCost)}
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            Total output generation cost
          </p>
        </div>

      </section>

      {/* Workload Breakdown */}
      <section className="mt-10">

        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            Workload Cost Breakdown
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Understand how much each workload contributes to your AI spending.
          </p>
        </div>

        <div className="bg-[#18181b] border border-gray-800 rounded-xl overflow-x-auto">

          <table className="w-full text-left min-w-175">
            <thead className="bg-[#222225] text-gray-400 text-sm">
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
            
              {results.map((item) => {
                
                const selecteditm=modelPricing.find((mod)=> mod.id === item.model)

                return(
                <tr
                  key={item.id}
                  className="border-t border-gray-800 text-sm hover:bg-[#202024]"
                >
                  <td className="p-4">{item.provider}</td>
                  <td className="p-4 font-medium">{item.model}</td>
                  <td className="p-4 font-medium">{selecteditm ?.status ??"unknown"}</td>
                  <td className="p-4 text-gray-400">
                    {item.taskType}
                  </td>
                  <td className="p-4">
                    {formatCurrency(item.inputCost)}
                  </td>
                  <td className="p-4">
                    {formatCurrency(item.outputCost)}
                  </td>
                  <td className="p-4 font-semibold text-green-400">
                    {formatCurrency(item.totalCost)}
                  </td>
                </tr>)
     })}
            </tbody>
          </table>

        </div>
      </section>

      {/* Cost Summary */}
      <section className="mt-8 bg-[#18181b] border border-gray-800 rounded-xl p-6">

        <h2 className="text-xl font-semibold mb-5">
          Spending Summary
        </h2>

        <div className="space-y-5">

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Input Token Spending</span>
              <span>{formatCurrency(totalInputCost)}</span>
            </div>

            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{
                  width: `${
                    totalMonthlyCost > 0
                      ? (totalInputCost / totalMonthlyCost) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Output Token Spending</span>
              <span>{formatCurrency(totalOutputCost)}</span>
            </div>

            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 rounded-full"
                style={{
                  width: `${
                    totalMonthlyCost > 0
                      ? (totalOutputCost / totalMonthlyCost) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* Next Step */}
      <section className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-500/10 border border-blue-500/20 rounded-xl p-6">

        <div>
          <h2 className="text-lg font-semibold">
            Ready to optimize your AI costs?
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Explore cheaper model alternatives and optimization opportunities.
          </p>
        </div>

        <button
          onClick={() => router.push("/analyse")}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-medium text-sm whitespace-nowrap"
        >
          Edit Workloads
        </button>

      </section>

    </main>
  );
}
