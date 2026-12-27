

Pricing methodology and verification status

All prices below are expressed in USD per 1 million tokens.

Important: The numeric values in this document are the values currently configured in "data/modelPrice.ts". They have not all been independently verified against the providers' live pricing pages. The URLs below are official provider pricing references, not confirmation that every listed model or price is officially published.

Verification date: 2026-12-27
Verification status: Official model-level price verification is pending where explicitly indicated.

---

1. OpenAI

Official pricing reference: https://openai.com/api/pricing/

Model| Input / 1M tokens| Output / 1M tokens| Status
gpt-4o-mini| $0.15| $0.60| Deprecated in engine
gpt-5.4| $2.50| $15.00| Pending verification
gpt-5.4-mini| $0.75| $4.50| Pending verification
gpt-5.2| $1.75| $14.00| Pending verification
gpt-5.6-luna| $0.20| $1.20| Pending verification
gpt-5.6-terra| $2.00| $12.00| Pending verification
gpt-6-luna| $0.10| $0.50| Pending verification
gpt-6.1-terra| $1.00| $5.00| Pending verification

Prompt caching

Model| Cache read / 1M| Cache write / 1M| Notes
gpt-4o-mini| $0.075| Not supplied| Write charge unknown
gpt-5.4| $0.075| Not supplied| Write charge unknown
gpt-5.4-mini| $0.075| Not supplied| Write charge unknown
gpt-5.2| $0.175| Not supplied| Write charge unknown
gpt-5.6-luna| $0.20| $0.25| 30-minute cache
gpt-5.6-terra| $0.20| $2.50| 30-minute cache
gpt-6-luna| $0.02| $0.25| 30-minute cache
gpt-6.1-terra| $0.05| $1.25| 30-minute cache

Caching reference: https://openai.com/api/pricing/

The cache prices above reflect the current local pricing data. Exact model-level verification is pending.

---

2. Anthropic

Official pricing reference: https://www.anthropic.com/pricing

Model| Input / 1M tokens| Output / 1M tokens| Status
Claude Haiku 4.5| $1.00| $5.00| Pending verification
Claude Sonnet 4.5| $3.00| $15.00| Deprecated in engine
Claude Sonnet 5.5| $2.00| $10.00| Pending verification
Claude Sonnet 5.6| $2.00| $10.00| Pending verification
Claude Opus 5.6| $4.00| $20.00| Pending verification

Prompt caching

Model| Cache write / 1M| Duration| Cache read
Claude Haiku 4.5| $1.25| 5 minutes| Not supplied
Claude Haiku 4.5| $2.00| 1 hour| Not supplied
Claude Sonnet 4.5| $3.75| 5 minutes| Not supplied
Claude Sonnet 4.5| $6.00| 1 hour| Not supplied
Claude Sonnet 5.5| $2.50| 5 minutes| Not supplied
Claude Sonnet 5.5| $4.00| 1 hour| Not supplied
Claude Sonnet 5.6| $2.50| 5 minutes| Not supplied
Claude Sonnet 5.6| $4.00| 1 hour| Not supplied
Claude Opus 5.6| $5.00| 5 minutes| Not supplied
Claude Opus 5.6| $8.00| 1 hour| Not supplied

Caching reference: https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching

Cache-read prices were not included in the local pricing data, so no cache savings are calculated for these entries.

---

3. Google Gemini

Official pricing reference: https://ai.google.dev/gemini-api/docs/pricing

Model| Input / 1M tokens| Output / 1M tokens| Status
gemini-4-carbon| $4.00| $20.00| Pending verification
gemini-4-neon| $3.00| $15.00| Pending verification
gemini-helium| $1.50| $7.50| Pending verification

Context caching

Model| Context cache price / 1M| Notes
gemini-4-carbon| $0.20| Charge type requires verification
gemini-4-neon| $0.15| Charge type requires verification
gemini-helium| $0.075| Charge type requires verification

Reference: https://ai.google.dev/gemini-api/docs/caching

The engine stores these as "contextCachePrice". They are not assumed to be equivalent to cache-read prices.

---

4. Mistral

Official pricing reference: https://mistral.ai/pricing

Model| Input / 1M tokens| Output / 1M tokens| Status
Mistral Large 4| $0.70| $2.10| Pending verification
Mistral Small 4| $0.15| $0.60| Pending verification
Mistral 5 Flash| $0.21| $0.60| Pending verification
Mistral 5 Nano| $0.105| $0.30| Pending verification

Prompt caching

Model| Cache read / 1M| Cache write
Mistral Large 4| $0.07| Unknown
Mistral 5 Flash| $0.025| Unknown
Mistral 5 Nano| $0.0125| Unknown

Reference: https://docs.mistral.ai/

Cache-write pricing is not supplied in the current engine data.

---

5. DeepSeek

Official pricing reference: https://api-docs.deepseek.com/quick_start/pricing

Model| Input / 1M tokens| Output / 1M tokens| Status
DeepSeek-V4-Flash| $0.14| $0.28| Pending verification
DeepSeek-V4-Pro| $0.435| $0.87| Pending verification

No caching prices are configured for these models.

---

6. Groq

Official pricing reference: https://groq.com/pricing

Model| Input / 1M tokens| Output / 1M tokens| Status
GLM 5.3| $1.75| $5.50| Pending verification
Kimi K3| $3.75| $18.75| Pending verification
Ember-1| $3.00| $15.00| Pending verification

Context caching

Model| Context cache price / 1M| Notes
GLM 5.3| $1.00| Charge type requires verification
Kimi K3| $0.30| Charge type requires verification
Ember-1| $1.00| Charge type requires verification

Reference: https://groq.com/pricing

The context-cache values are recorded from the local engine data and require model-level verification.

---

7. Pricing limitations and assumptions

1. All configured prices are in USD per million tokens.
2. The application calculates estimated costs using the configured input and output token prices.
3. Deprecated models are retained in the dataset for reference but excluded from active recommendations.
4. Cache-read, cache-write, and context-cache prices are treated as separate pricing fields.
5. Missing cache prices are not assumed to be zero.
6. Unknown cache-write charges are not treated as free.
7. Provider pricing may change. Estimates are not guaranteed to match actual invoices.
8. Model-level price verification must be completed before describing a value as an officially confirmed provider price.

8. Source verification checklist

Before claiming a price is officially verified, confirm:

- [ ] The exact model is listed by the provider.
- [ ] Input price matches the configured value.
- [ ] Output price matches the configured value.
- [ ] Cache-read price is verified separately.
- [ ] Cache-write price and duration are verified separately.
- [ ] The actual date of verification is recorded.