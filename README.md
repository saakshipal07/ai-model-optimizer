AI Model Optimizer

An AI workload cost analysis tool that helps teams estimate LLM spending, compare model costs, and explore potential optimization opportunities.

Problem

As applications increasingly depend on large language models, API costs can become difficult to monitor and control.

Teams need a clearer understanding of workload-level spending and alternative model costs.

AI Model Optimizer provides a simple way to analyze workloads and explore potential savings.

Features

- Multiple AI workload inputs.
- Plain-English workload extraction using Gemini.
- Manual workload entry and editing.
- Zod validation of extracted workload data.
- Deterministic input and output token cost calculations.
- Model recommendations based on provider and quality requirements.
- Separate visibility into additional optimization opportunities.
- Lead capture using Supabase.
- Shareable public cost analysis reports.

Current limitations: Batch processing, automatic intelligent routing, and committed-capacity savings are not fully implemented. These are not included in the calculated savings.

Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Google Gemini API
- Zod
- Supabase
- Vitest
- Lucide React

Getting Started

Prerequisites

- Node.js
- npm
- A Gemini API key
- A Supabase project

Installation

Clone the repository:

git clone <https://github.com/saakshipal07/ai-model-optimizer.git>
cd ai-model-optimizer

Install dependencies:

npm install

Environment Variables

Create ".env.local" in the project root:

GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key

Never commit ".env.local" or private API keys.

Run Locally

npm run dev

Open:

http://localhost:3000

Testing

Run automated tests:

npm test

Run lint:

npm run lint

Build the application:

npm run build

Application Flow

1. User opens the analyzer.
2. User enters workloads manually or describes them in plain English.
3. Gemini extracts structured workload information.
4. Zod validates the extracted information.
5. User reviews and edits workload data.
6. The deterministic cost engine calculates monthly spending.
7. The application displays model recommendations and available optimization estimates.
8. Users can submit their contact details and create shareable reports.

Project Documentation

- "ARCHITECTURE.md" — System design and architecture.
- "BUILD_LOG.md" — Development progress.
- "RETRO.md" — Development retrospective.
- "TESTS.md" — Automated test coverage.
- "PRICING_SOURCES.md" — Pricing references and verification status.
- "MODEL_TIERS.md" — Model quality tier assumptions.
- "PROMPTS.md" — LLM prompts and output schema.
- "GTM.md" — Go-to-market strategy.
- "UNIT_ECONOMICS.md" — Business model and financial assumptions.
- "CUSTOMER_CONVERSATIONS.md" — Customer discovery scenarios and validation plan.
- "LANDING_COPY.md" — Landing page messaging.
- "METRICS.md" — Product success metrics.

Disclaimer

Cost calculations are estimates based on user inputs and the configured pricing dataset. Actual provider invoices may differ due to pricing changes, tokenization, caching behavior, and other billing factors.