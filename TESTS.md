Automated Tests

Test Framework

- Framework: Vitest 4.1.12
- Language: TypeScript
- Validation library: Zod
- Run all tests: "npm test"
- Test command: "vitest run"

Test Files

1. "library/__tests__/costEngine.test.ts"

Tests the workload cost calculation and model-downgrade savings aggregation.

Test| What it covers
Calculates total input and output tokens| Verifies monthly token volume calculations.
Calculates input token cost correctly| Checks input token pricing.
Calculates output token cost correctly| Checks output token pricing.
Calculates total workload cost correctly| Verifies input and output costs are added correctly.
Returns zero cost when requests are zero| Checks zero-volume workloads.
Handles large workloads| Checks calculations with high request volumes.
Rejects negative input values| Ensures negative numeric inputs are rejected.
Rejects invalid numeric values| Ensures invalid numbers such as NaN are rejected.
Counts only one recommendation per workload| Verifies alternative recommendations are not added together and savings are not double-counted.

2. "library/__tests__/workloadSchema.test.ts"

Tests the Zod schema used to validate AI-extracted workload data.

Test| What it covers
Accepts valid extracted workload data| Verifies valid structured workload data.
Accepts null values for fields that allow null| Checks optional information represented as null.
Rejects invalid percentage values| Rejects percentages outside the 0–100 range.
Rejects missing required fields| Rejects incomplete extracted workload objects.

Test Results

Latest local test run:

- Test files: 3 passed
- Total tests: 13 passed
- Failed tests: 0

All 13 tests passed in the local development environment.

Optimization Calculation Scope

The current cost engine calculates input token cost, output token cost, and total workload cost.

The model-downgrade aggregation test verifies that only the first selected recommendation is used for each workload, rather than adding multiple alternative recommendations together.

Prompt caching is calculated and displayed separately from model-downgrade savings. Batch processing, intelligent routing, and committed capacity are not included in the current savings total because their complete calculation engines are not implemented.

Limitations

- Tests validate deterministic cost calculations and Zod schema validation.
- Tests do not call the Gemini API or measure LLM extraction accuracy.
- Tests do not verify live provider pricing.
- Tests do not validate Supabase integration or report sharing.
- Optimization levers that are not fully implemented are not represented as completed calculations.

Running Tests

Run all automated tests:

npm test

Vitest executes the test files and reports passed and failed test cases.