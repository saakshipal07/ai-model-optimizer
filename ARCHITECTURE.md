ARCHITECTURE.md

1. System Overview

AI Model Optimizer is a web application that helps users estimate their monthly LLM spending and explore potential cost optimization opportunities.

The application accepts workload information through manual forms or AI-assisted plain-English input. The extracted information is validated, reviewed by the user, and passed to a deterministic cost calculation engine.

The application uses Next.js, TypeScript, Google Gemini, and Supabase.

2. System Architecture Diagram

flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C{Input Method}

    C --> D[Manual Workload Form]
    C --> E[Plain-English Description]

    E --> F[Next.js API Route]
    F --> G[Google Gemini API]
    G --> H[Structured JSON Response]
    H --> I[Zod Validation]

    I --> J[User Reviews and Edits]
    D --> J

    J --> K[Workload Validation]
    K --> L[Deterministic Cost Engine]
    L --> M[Model Recommendations]
    M --> N[Results Dashboard]

    N --> O[Supabase]
    N --> P[Report API]
    P --> O
    O --> Q[Public Shareable Report]

3. Data Flow

Step 1: Workload Input

Users can enter workloads through:

- Manual workload forms.
- Plain-English workload descriptions.

The application supports multiple workload entries.

Step 2: AI-Assisted Extraction

When users provide plain-English descriptions:

1. The frontend sends the description to the Next.js API route.
2. The API sends the request to Google Gemini.
3. Gemini extracts workload fields into structured JSON.
4. The response is validated using Zod.
5. The extracted values are returned to the frontend.

Missing or ambiguous information should be reviewed and corrected by the user.

Step 3: User Review and Validation

Users can review and edit extracted workload values before submitting them.

Manual input remains available as a fallback.

The application validates required fields and numeric values before calculation.

Step 4: Cost Calculation

The deterministic TypeScript cost engine calculates:

- Monthly input token cost.
- Monthly output token cost.
- Total monthly workload cost.
- Combined monthly AI spending.
- Annualized spending estimates.

The recommendation logic compares available models against the workload's quality requirement.

Only implemented and verified savings are included in the displayed optimization totals. Unsupported or incomplete optimization levers are not presented as realized savings.

Step 5: Results

The results dashboard displays:

- Current monthly AI spending.
- Annualized AI spending.
- Workload-level cost breakdown.
- Model recommendations.
- Available optimization opportunities.

Step 6: Lead Capture and Report Sharing

Users can optionally submit their email and company details after viewing results.

Lead information is stored in Supabase.

When a user creates a shareable report:

1. The frontend sends the calculated workload results to the report API.
2. The API creates a unique report identifier.
3. The report data is stored in Supabase.
4. The application generates a public report URL.
5. The public report page retrieves and displays the saved report.

Personal contact information is excluded from the public report payload.

4. Technology Stack and Rationale

Technology| Purpose| Why it was chosen
Next.js| Frontend and API routes| Provides routing, server-side functionality, and frontend development in one framework.
React| UI development| Supports reusable components and interactive interfaces.
TypeScript| Application logic| Provides static typing and reduces common data-related errors.
Tailwind CSS| Styling| Enables rapid and consistent UI development.
Google Gemini| AI workload extraction| Converts natural-language descriptions into structured workload information.
Zod| Schema validation| Validates AI-generated data before application processing.
Supabase| Database| Provides managed PostgreSQL storage for leads and reports.
Lucide React| Icons| Provides reusable interface icons.

5. Keeping LLM Cost and Latency Bounded

The application uses the LLM only for workload extraction rather than for cost calculations or recommendations.

This design helps limit unnecessary model usage.

Current design decisions:

- AI is called only when the user chooses plain-English workload extraction.
- Manual workload entry does not require an LLM call.
- Cost calculations use deterministic TypeScript functions.
- Model recommendations use application-side logic.
- Structured output reduces unnecessary response content.
- The application validates the extracted response before using it.

Additional production safeguards:

- Enforce maximum input length.
- Set request timeouts.
- Apply per-user and per-IP rate limits.
- Add a daily API spending limit.
- Monitor token usage and API latency.
- Cache reusable non-user-specific reference data.

The current MVP does not yet implement every production safeguard.

6. Scaling to 10,000 Reports Per Day

The current implementation is designed as an MVP rather than a high-volume production system.

To support 10,000 reports per day, I would make the following improvements:

Backend and API

- Move report generation and expensive processing into background jobs.
- Use a queue system to manage high request volumes.
- Add API rate limiting and request validation.
- Use stateless application instances behind a load balancer.
- Add retries and idempotency for report creation.

Database

- Add indexes on report identifiers and frequently queried fields.
- Use database connection pooling.
- Monitor query performance.
- Apply report expiration and retention policies.
- Separate public report access from private lead information.

Performance

- Cache static pricing and model metadata.
- Avoid unnecessary Gemini API calls.
- Use asynchronous processing for operations that do not need immediate responses.
- Monitor API response times and database latency.

Reliability and Security

- Add structured logging and error monitoring.
- Add automated backups.
- Implement stronger access policies.
- Protect public endpoints against abuse.
- Use server-side validation and appropriate database permissions.

Future Architecture

At higher scale, I would consider separating the application into dedicated services:

1. Workload extraction service.
2. Cost calculation and recommendation service.
3. Report generation service.
4. Lead management service.

These services could be deployed independently as traffic and operational requirements grow.

7. Current MVP Limitations

- The application currently uses a single Next.js application for frontend and backend functionality.
- AI extraction depends on an external Gemini API.
- Cost calculations depend on the accuracy and freshness of the pricing dataset.
- Some optimization levers are represented in the interface but are not yet fully implemented in the calculation engine.
- Production-grade rate limiting, monitoring, and background processing require further work.
- Supabase public report access requires additional hardening before production use.

8. Future Improvements

- Add authentication and private report management.
- Implement fully verified caching and batch optimization calculations.
- Add more provider pricing sources.
- Introduce workload history and comparison.
- Add production monitoring and automated alerts.
- Improve scalability through background processing and service separation.