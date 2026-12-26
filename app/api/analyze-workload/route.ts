import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { workloadSchema } from "@/library/workloadSchema";

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

export async function POST(request: Request) {

 
  try {
    const body = await request.json();
    const description = body.description;

    if (
      typeof description !== "string" ||
      !description.trim() ||
      description.length > 8000
    ) {
      return NextResponse.json(
        { error: "Please provide a description under 8,000 characters." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }
 const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


    const prompt = `
You are a workload information extraction assistant for an AI cost optimizer.

Extract workload details from the user's description.

Return ONLY valid JSON with this exact structure:

{
  "workloads": [
    {
      "taskType": null,
      "provider": null,
      "model": null,
      "requestsPerMonth": null,
      "inputTokens": null,
      "outputTokens": null,
      "qualityRequirement": null,
      "repeatedPrefixShare": null,
      "batchEligibleShare": null,
      "status": null,
      "inferredFields": []
    }
  ]
}


User description:
${description}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    const parsed = JSON.parse(text);
    const validated = workloadSchema.safeParse(parsed);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Gemini returned invalid workload data. Please try again." },
        { status: 422 }
      );
    }

    return NextResponse.json(validated.data);

  } catch (error) {
    console.error("Workload analysis error:", error);

    return NextResponse.json(
      { error: "Unable to analyze the workload. Please try again." },
      { status: 500 }
    );
  }
}