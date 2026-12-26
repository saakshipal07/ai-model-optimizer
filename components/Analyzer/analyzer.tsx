"use client";

import React, { useState } from "react";
import { Sparkles, NotepadText } from "lucide-react";
import Workloadform from "@/components/Analyzer/Workloadform";

type ExtractedWorkload = {
  taskType: string | null;
  provider: string | null;
  model: string | null;
  requestsPerMonth: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  qualityRequirement: string | null;
  repeatedPrefixShare: number | null;
  batchEligibleShare: number | null;
  status: string | null;
  inferredFields: string[];
};

type AnalyzeResponse = {
  workloads: ExtractedWorkload[];
};

function Analyzer() {
  const [mode, setMode] = useState<"ai" | "manual">("manual");
  const [description, setDescription] = useState("");

   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const [extractedData, setExtractedData] =
  useState<AnalyzeResponse | null>(null);
  

  const handleAnalyze = async () => {
    console.log("handelAnalyze clicked....")
  try {
    setLoading(true);
    setError("");
    setExtractedData(null);

    const response = await fetch("/api/analyze-workload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ description }),
    });

    const data = await response.json();
    console.log("response: ",data)

    if (!response.ok) {
      throw new Error(data.error || "Analysis failed");
    }

    setExtractedData(data);

  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="w-full min-h-screen flex flex-col items-center py-15 px-5 md:px-15">
      <div className="flex flex-col w-full md:w-[90%] items-center text-center gap-10">
        <h1 className="text-4xl md:text-[60px] font-serif font-semibold">
          Lets Optimize Your AI Cost.
        </h1>

        <p className="text-xl md:text-3xl max-w-2xl">
          Understand your current AI spending and discover opportunities to save.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6 w-full">
          <button
            type="button"
            onClick={() => setMode("ai")}
            className={`flex flex-col items-start gap-2 border-2 rounded-2xl p-6 text-left w-full md:w-96 ${
              mode === "ai" ? "border-blue-500" : "border-gray-600"
            }`}
          >
            <Sparkles size={32} />
            <h2 className="text-2xl">Describe with AI</h2>
            <p className="text-lg">
              Describe your workload in plain English.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setMode("manual")}
            className={`flex flex-col items-start gap-2 border-2 rounded-2xl p-6 text-left w-full md:w-96 ${
              mode === "manual" ? "border-blue-500" : "border-gray-600"
            }`}
          >
            <NotepadText size={32} />
            <h2 className="text-2xl">Manual Entry</h2>
            <p className="text-lg">
              Enter workload details yourself.
            </p>
          </button>
        </div>
      </div>

      <div className="w-full mt-12">
        {mode === "ai" ? (
          <div className="max-w-4xl mx-auto w-full border border-gray-600 rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-2xl font-semibold">
              Describe Your AI Workload
            </h2>

            <p className="text-gray-400">
              Explain what your application does and how it uses AI.
            </p>

            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: I run a customer support chatbot that receives 50,000 requests per month. Each request uses around 1,000 input tokens and generates 300 output tokens."
              className="w-full bg-slate-900 border border-gray-700 rounded-lg p-4"
            />
<button
  type="button"
  onClick={handleAnalyze}
  disabled={!description.trim() || loading}
  className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl p-3 font-semibold"
>
  <Sparkles className="inline mr-2" size={18} />
  {loading ? "Analyzing..." : "Analyze with AI"}
</button>

            <p className="text-xs text-gray-400">
              Extracted details will be shown for your review before cost calculation.
            </p>
          </div>
        ) : (
          <Workloadform />
        )}
      </div>
    </main>
  );
}

export default Analyzer;