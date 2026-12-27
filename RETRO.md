

1. The hardest bug I hit, and how I found it

One of the most frustrating bugs I encountered was during lead submission to Supabase. The frontend form appeared to work, but submitting the form returned a database permission error.

Initially, I suspected that the problem was related to my Supabase connection or environment variables. I checked the Supabase URL and anonymous key in ".env.local" and verified that my client configuration was using the correct variable names.

After checking the browser console, I found the actual error code: "42501", indicating insufficient database privileges. The error message specifically mentioned that the current role did not have permission to insert records into the "leads" table.

I then checked the table's Row Level Security configuration and discovered that enabling RLS and creating an insert policy did not automatically give the anonymous role the required table-level INSERT privilege.

I fixed the issue by granting the required permission to the "anon" role:

GRANT INSERT ON TABLE public.leads TO anon;

After that, lead submission worked successfully.

This experience taught me that debugging a database integration requires checking multiple layers: environment configuration, database permissions, RLS policies, and application code. Instead of repeatedly changing frontend code, reading the actual error message helped me identify the root cause.

2. A decision I reversed during the week, and what changed my mind

One design decision I reconsidered was how the Get Started button should navigate users to the Analyzer page.

Initially, I considered using a scrolling approach that would move the user from the landing page to the analyzer section. This seemed simpler because everything could remain on one page.

However, as I developed the application, I realized that the Analyzer was becoming a separate workflow with its own input form, AI-assisted extraction, validation, and workload submission process.

Keeping everything on the landing page would make the application harder to organize as more functionality was added.

I therefore changed the approach and implemented navigation to a dedicated Analyzer page using Next.js routing.

This gave the application a clearer separation between the marketing experience and the actual product workflow. It also made it easier to manage the Analyzer independently and prepare for future features.

The decision taught me that the simplest implementation is not always the best architectural choice. I should consider how a feature will grow rather than only how quickly I can implement it.

3. How my intake prompt evolved

My initial workload extraction prompt focused mainly on identifying fields such as provider, model, request volume, input tokens, and output tokens.

During testing, I discovered that the model could misunderstand the user's actual workload type.

For example, I tested a customer-support workload. Instead of identifying it as a conversational workload, the model classified it as "classification".

This happened because customer support can involve multiple activities, including answering questions, categorizing requests, and routing conversations. My early instructions did not clearly distinguish these activities.

I improved the prompt by adding more explicit task-type instructions:

Distinguish between general chat and classification.

Use chat when the primary workload involves
answering user questions or maintaining conversations.

Use classification when the primary workload
assigns categories or labels to incoming data.

Do not guess when the task type is ambiguous.

I also added instructions to avoid inventing missing values and to return null when information was unavailable.

Another important improvement was keeping cost calculations outside the LLM. Gemini is responsible only for extracting workload information, while TypeScript handles cost calculations and recommendations.

This separation makes the application more predictable and easier to debug. I also retained user review and manual editing because AI extraction should not be treated as automatically correct.

4. How I used AI coding tools

I used ChatGPT as a development assistant throughout the assignment, particularly when learning Next.js, TypeScript, API integration, debugging, and structuring the application.

I also integrated Google Gemini into the application itself for plain-English workload extraction. These were two different uses of AI: ChatGPT helped me understand and develop the project, while Gemini powered a feature inside the product.

I used AI assistance to understand errors, review implementation approaches, improve prompts, and work through unfamiliar concepts. However, I did not want to blindly copy code without understanding what it did. I tried to inspect the implementation, run it locally, and check browser console output.

One example was the model-pricing lookup bug. Initially, the selected model was not matching the corresponding pricing entry. I investigated the selected model name and the available pricing model names using console logs. I discovered that capitalization and whitespace differences were causing the mismatch. Normalizing both strings using "trim().toLowerCase()" resolved the issue.

This reinforced an important lesson: AI suggestions are useful, but they are not proof that code works. I relied on actual application behavior and error messages to verify solutions.

I also avoided treating AI-generated pricing information as authoritative without checking the available source documentation.