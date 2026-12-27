PROMPTS.md

1. Purpose

AI Model Optimizer uses an LLM to convert a user's plain-English description of their AI workload into structured workload data.

For example, a user can describe their application, expected monthly requests, model usage, and task requirements in ordinary language.

The LLM extracts the available information and returns structured JSON that can be reviewed and edited by the user before calculation.

The LLM is used for workload intake only. Cost calculations, model recommendations, and savings estimates are handled by deterministic application logic.

2. Model and Integration

- Integration: Google Gemini API
- SDK: "@google/genai"
- API route: "app/api/analyze-workload/route.ts"
- Validation: Zod
- Schema location: "library/workloadSchema.ts"

3. Full Workload Extraction Prompt

The following is the intended extraction prompt used by the application:

You are an AI workload extraction assistant for AI Model Optimizer.

Your task is to extract structured workload information
from the user's plain-English description.

Extract the following fields:

1. taskType
2. provider
3. model
4. requestsPerMonth
5. inputTokens
6. outputTokens
7. qualityRequirement
8. repeatedPrefixShare
9. batchEligibleShare

Instructions:

- Extract only information explicitly provided by the user.
- Do not invent missing values.
- If a value is missing or unclear, return null.
- Do not guess the model or provider.
- Distinguish between general chat and classification.
- Use the closest supported task type only when the
  user's description clearly indicates it.
- Return numeric values as numbers.
- Return percentages as numbers between 0 and 100.
- Do not calculate costs or savings.
- Do not recommend alternative models.
- Do not include explanations outside the JSON.

Return valid JSON using this structure:

{
  "workloads": [
    {
      "taskType": "string or null",
      "provider": "string or null",
      "model": "string or null",
      "requestsPerMonth": "number or null",
      "inputTokens": "number or null",
      "outputTokens": "number or null",
      "qualityRequirement": "string or null",
      "repeatedPrefixShare": "number or null",
      "batchEligibleShare": "number or null"
    }
  ]
}

4. Expected Output Schema

The expected response is a JSON object containing a "workloads" array.

Example:

{
  "workloads": [
    {
      "taskType": "chat",
      "provider": "OpenAI",
      "model": "gpt-5.6",
      "requestsPerMonth": 50000,
      "inputTokens": 1000,
      "outputTokens": 300,
      "qualityRequirement": "medium",
      "repeatedPrefixShare": 40,
      "batchEligibleShare": 20
    }
  ]
}

Missing information should be represented as "null", not fabricated values.

5. Validation and User Review

The application validates extracted data using the Zod schema defined in:

"library/workloadSchema.ts"

The extraction result is not treated as automatically correct.

The workflow is:

1. User enters a plain-English workload description.
2. The API sends the description to Gemini.
3. Gemini returns structured workload data.
4. The application validates the response.
5. The user reviews and edits extracted values.
6. The user can correct the values before submitting.
7. The deterministic cost engine processes the confirmed workload data.

Manual workload entry remains available as a fallback.

6. Why This Prompt Was Designed This Way

- Explicit fields: Listing every expected field reduces inconsistent output.
- No guessing: Missing information should remain null rather than becoming fabricated input.
- JSON-only response: Structured output makes it easier for the application to parse the response.
- Task-type distinction: Chat, classification, summarization, and extraction have different optimization requirements.
- Separation of responsibilities: The LLM extracts information, while application code performs calculations.
- User confirmation: Human review reduces the risk of incorrect AI-extracted values affecting cost estimates.

7. What Did Not Work and Lessons Learned

Task-type classification ambiguity

During testing, a customer-support workload was classified as "classification" instead of "chat".

This showed that task descriptions can overlap and that the model may interpret the same workload differently depending on wording.

Lesson: Task-type instructions need clearer examples and distinctions. Extracted task types should remain editable by the user.

Missing workload information

A user may describe an application without providing exact request volume or token usage.

Lesson: Missing values should not be guessed. The application should allow the user to supply or correct these values manually.

Dependence on LLM output

LLM responses can be incomplete, malformed, or inconsistent.

Lesson: Validate responses before using them and provide a manual-entry fallback.

8. Limitations

- Extraction accuracy depends on how clearly the user describes the workload.
- The LLM may misunderstand ambiguous task descriptions.
- Extracted values require user review.
- The LLM does not independently verify actual provider usage or billing data.
- Cost estimates are calculated separately using the application's pricing dataset.

9. Future Improvements

- Add more examples for ambiguous task types.
- Improve structured output enforcement.
- Add retry and clearer error handling for invalid responses.
- Evaluate extraction accuracy against a fixed set of test descriptions.
- Support more workload types and provider-specific model names.