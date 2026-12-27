import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPERBASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPERBASE_ANON_KEY;

export async function POST(request: Request) {
  console.log("URL:",supabaseUrl)
  console.log("KEY:",supabaseKey)
  try {
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: "Supabase environment variables are missing." },
        { status: 500 }
      );
    }

    const { results } = await request.json();

    if (!Array.isArray(results) || results.length === 0) {
      return NextResponse.json(
        { error: "No report results were provided." },
        { status: 400 }
      );
    }

    // Store only report-related fields, never personal information.
    const safeResults = results.map((item) => ({
      provider: item.provider,
      model: item.model,
      requestsPerMonth: item.requestsPerMonth,
      inputTokens: item.inputTokens,
      outputTokens: item.outputTokens,
      taskType: item.taskType,
      qualityRequirement: item.qualityRequirement,
      inputCost: item.inputCost,
      outputCost: item.outputCost,
      totalCost: item.totalCost,
      status: item.status,
      repeatedPrefixShare: item.repeatedPrefixShare,
      batchEligibleShare: item.batchEligibleShare,
    }));

    const supabase = createClient(supabaseUrl, supabaseKey);
    const reportId = crypto.randomUUID();

    const { error } = await supabase.from("reports").insert({
      report_id: reportId,
      report_data: safeResults,
    });

    if (error) {
      console.error("Report save error:", error);
      return NextResponse.json(
        { error: "Unable to save report." },
        { status: 500 }
      );
    }

    return NextResponse.json({ reportId });
  } catch (error) {
    console.error("Report API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while creating the report." },
      { status: 500 }
    );
  }
}