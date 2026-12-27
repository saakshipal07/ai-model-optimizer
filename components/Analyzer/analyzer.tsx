"use client";

import { useState } from "react";
import { Sparkles, NotepadText } from "lucide-react";
import Workloadform, {
  type Workload,
} from "@/components/Analyzer/Workloadform";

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

  const [reviewWorkloads, setReviewWorkloads] =
    useState<ExtractedWorkload[]>([]);

  const [approvedWorkloads, setApprovedWorkloads] =
    useState<Workload[] | null>(null);

  // Call Gemini API
  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");
      setReviewWorkloads([]);
      setApprovedWorkloads(null);

      const response = await fetch("/api/analyze-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data: AnalyzeResponse | { error?: string } =
        await response.json();

      if (!response.ok) {
        throw new Error(
          "error" in data
            ? data.error || "Analysis failed"
            : "Analysis failed"
        );
      }

      if (!("workloads" in data) || !data.workloads.length) {
        throw new Error("No workloads were extracted.");
      }

      setReviewWorkloads(data.workloads);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Update an extracted field
  const handleReviewChange = (
    index: number,
    field: keyof ExtractedWorkload,
    value: string | number | null
  ) => {
    setReviewWorkloads((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  // Approve extracted workloads
  const handleApprove = () => {
    console.log("APprove is clicked ....")
    console.log("Review workload", reviewWorkloads)
    const toPercentage = (value: number | string | null) => {
  if (value === null || value === "") return "";

  const num = Number(value);
  if (!Number.isFinite(num)) return "";
  // Convert fractions (0–1) into percentages (0–100).
  if(num >=0 && num<=1){
    return String(num*100);
  }
  return String(num);
};
    if (reviewWorkloads.length === 0) return;

    const formattedWorkloads: Workload[] = reviewWorkloads.map(
      (item, index) => ({
        id: Date.now() + index,
        provider: item.provider ?? "",
        model: item.model ?? "",
        requestsPerMonth: item.requestsPerMonth?.toString() ?? "",
        inputTokens: item.inputTokens?.toString() ?? "",
        outputTokens: item.outputTokens?.toString() ?? "",
        taskType: item.taskType?.toLowerCase().includes("chat")
          ? "chat"
          : item.taskType ?? "",
        qualityRequirement: item.qualityRequirement ?? "",

        repeatedPrefixShare: toPercentage(item.repeatedPrefixShare),

        batchEligibleShare:toPercentage(item.batchEligibleShare),
        status: item.status ?? "",
      })
    );
    setApprovedWorkloads(formattedWorkloads);
    console.log("formatted workloads",formattedWorkloads)
    console.log("Approve functon is completed")
  };

  return (
    <main className="w-full min-h-screen flex flex-col items-center py-15 px-5 md:px-15">

      {/* Page heading */}
      <div className="flex flex-col w-full md:w-[90%] items-center text-center gap-10">

        <h1 className="text-4xl md:text-[60px] font-serif font-semibold">
          Lets Optimize Your AI Cost.
        </h1>

        <p className="text-xl md:text-3xl max-w-2xl">
          Understand your current AI spending and discover opportunities
          to save.
        </p>

        {/* Mode selection */}
        <div className="flex flex-col md:flex-row justify-center gap-6 w-full">

          <button
            type="button"
            onClick={() => {
              setMode("ai");
              setApprovedWorkloads(null);
            }}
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
            onClick={() => {
              setMode("manual");
              setApprovedWorkloads(null);
            }}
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

      {/* AI and Manual sections */}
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
              placeholder="Example: I run a customer support chatbot with 50,000 requests per month. Each request uses 1,000 input tokens and generates 300 output tokens."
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

            {error && (
              <p className="text-red-400">{error}</p>
            )}

            <p className="text-xs text-gray-400">
              Extracted details will be shown for your review before
              cost calculation.
            </p>

          </div>

        ) : (
          <Workloadform />
        )}

      </div>

      {/* AI Review Section */}
      {mode === "ai" && reviewWorkloads.length > 0 && (
        <div className="w-full max-w-4xl mx-auto mt-8 border border-gray-700 rounded-2xl p-6 flex flex-col gap-6">

          <h2 className="text-2xl font-semibold">
            Review AI Extracted Information
          </h2>

          <p className="text-sm text-gray-400">
            Review and correct the extracted information before
            continuing. Missing information must be entered manually.
          </p>

          {reviewWorkloads.map((item, index) => (
            <div
              key={index}
              className="border border-gray-700 rounded-xl p-5 flex flex-col gap-4"
            >

              <h3 className="text-xl font-semibold">
                Workload {index + 1}
              </h3>

              {/* Task type */}
              <label>Task Type</label>
              <select
                value={item.taskType ?? ""}
                onChange={(e) =>
                  handleReviewChange(index, "taskType", e.target.value)
                }
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              >
                <option value="">Select task type</option>
                <option value="chat">Chat</option>
                <option value="classification">Classification / Extraction</option>
                <option value="summarization">Summarization</option>
                <option value="code">Code Generation</option>
                <option value="rag">RAG / Q&A</option>
                <option value="agentic">Agentic / Multi-step</option>
              </select>

              {/* Requests */}
              <label>Requests per Month</label>
              <input
                type="number"
                min="1"
                value={item.requestsPerMonth ?? ""}
                onChange={(e) =>
                  handleReviewChange(
                    index,
                    "requestsPerMonth",
                    e.target.value === "" ? null : Number(e.target.value)
                  )
                }
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              />

              {/* Input tokens */}
              <label>Average Input Tokens</label>
              <input
                type="number"
                min="0"
                value={item.inputTokens ?? ""}
                onChange={(e) =>
                  handleReviewChange(
                    index,
                    "inputTokens",
                    e.target.value === "" ? null : Number(e.target.value)
                  )
                }
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              />

              {/* Output tokens */}
              <label>Average Output Tokens</label>
              <input
                type="number"
                min="0"
                value={item.outputTokens ?? ""}
                onChange={(e) =>
                  handleReviewChange(
                    index,
                    "outputTokens",
                    e.target.value === "" ? null : Number(e.target.value)
                  )
                }
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              />

              {/* Quality */}
              <label>Quality Requirement</label>
              <select
                value={item.qualityRequirement ?? ""}
                onChange={(e) =>
                  handleReviewChange(
                    index,
                    "qualityRequirement",
                    e.target.value
                  )
                }
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              >
                <option value="">Select quality requirement</option>
                <option value="frontier">Must stay frontier</option>
                <option value="good-enough">Good enough is fine</option>
                <option value="cheapest">Cheapest that works</option>
              </select>

              {/* Provider */}
              <label>Current Provider</label>
              <select
                value={item.provider ?? ""}
                onChange={(e) =>
                  handleReviewChange(index, "provider", e.target.value)
                }
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              >
                <option value="">Select provider</option>
                <option value="OpenAI">OpenAI</option>
                <option value="Anthropic">Anthropic</option>
                <option value="Google">Google</option>
                <option value="Mistral">Mistral</option>
                <option value="DeepSeek">DeepSeek</option>
                <option value="Groq">Groq</option>
              </select>

              {/* Model */}
              <label>Current Model</label>
              <input
                type="text"
                value={item.model ?? ""}
                onChange={(e) =>
                  handleReviewChange(index, "model", e.target.value)
                }
                placeholder="Select model in the next form"
                disabled
                className="bg-slate-900 border border-gray-700 rounded-lg p-3 opacity-60"
              />

              <p className="text-xs text-gray-400">
                AI-inferred fields:{" "}
                {item.inferredFields.join(", ") || "None"}
              </p>

            </div>
          ))}

          <button
            type="button"
            onClick={handleApprove}
            className="bg-violet-600 hover:bg-violet-700 rounded-xl p-4 font-semibold"
          >
            Approve & Continue
          </button>

        </div>
      )}

      {/* Approved Workload Form */}
      {mode === "ai" && approvedWorkloads && (
        <div className="w-full mt-8">

          <h2 className="text-2xl font-semibold text-center mb-6">
            Complete Your Workload Details
          </h2>

          <Workloadform
            key={approvedWorkloads[0]?.id ?? "ai-approved"}
            initialWorkloads={approvedWorkloads}
          />

        </div>
      )}

    </main>
  );
}

export default Analyzer;