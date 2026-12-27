"use client";

import { useState } from "react";
import { supabase } from "@/library/supabase";

export default function LeadCapture() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [spendBand, setSpendBand] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.from("leads").insert({
        email: email.trim(),
        company: company.trim() || null,
        role: role.trim() || null,
        spend_band: spendBand || null,
      });

      if (error) throw error;

      setMessage("Thank you! Your details have been submitted.");
      setEmail("");
      setCompany("");
      setRole("");
      setSpendBand("");
    } 
    
    catch (error) {
  console.error("Lead submission error:", error);

  if (error && typeof error === "object") {
    const dbError = error as {
      message?: string;
      code?: string;
      details?: string;
      hint?: string;
    };

    console.log("Error message:", dbError.message);
    console.log("Error code:", dbError.code);
    console.log("Error details:", dbError.details);
    console.log("Error hint:", dbError.hint);

    setMessage(
      dbError.message || "Unable to submit your details."
    );
  } else {
    setMessage("Unable to submit your details. Please try again.");
  }
   }finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#18181b] border border-white/10 rounded-xl p-6 mb-12">
      <h2 className="text-xl font-semibold">
        Get AI Cost Optimization Insights
      </h2>

      <p className="text-gray-400 text-sm mt-2 mb-5">
        Share your details to receive follow-up information about
        optimizing your AI infrastructure costs.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          required
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email address"
          className="w-full bg-black border border-white/10 rounded-lg p-3"
        />

        <input
          type="text"
          maxLength={120}
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company name (optional)"
          className="w-full bg-black border border-white/10 rounded-lg p-3"
        />

        <input
          type="text"
          maxLength={100}
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Your role (optional)"
          className="w-full bg-black border border-white/10 rounded-lg p-3"
        />

        <select
          value={spendBand}
          onChange={(e) => setSpendBand(e.target.value)}
          className="w-full bg-black border border-white/10 rounded-lg p-3"
        >
          <option value="">Monthly AI spend (optional)</option>
          <option value="Under $1,000">Under $1,000</option>
          <option value="$1,000-$5,000">$1,000–$5,000</option>
          <option value="$5,000-$10,000">$5,000–$10,000</option>
          <option value="$10,000-$50,000">$10,000–$50,000</option>
          <option value="Above $50,000">Above $50,000</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-white text-black px-6 py-3 rounded-lg font-medium disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Details"}
        </button>

        {message && (
          <p className="text-sm text-gray-300" role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}