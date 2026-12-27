

Purpose

This document describes how AI models are grouped into quality tiers for different workload types in AI Model Optimizer.

The tiers help the optimizer recommend lower-cost models while attempting to preserve the quality required for each task.

Quality Tier Definitions

Tier| Meaning| Typical use
High| Strong reasoning, accuracy, and complex-task capability| Complex reasoning, coding, detailed analysis
Medium| Good general-purpose capability for everyday tasks| Classification, summarization, standard chat
Basic| Suitable for simpler, well-defined tasks| Extraction, simple classification, short summaries

These are internal recommendation categories, not official provider quality ratings.

Task-Type Model Placement

Task type| Preferred tier| Why this tier is appropriate
Complex reasoning| High| Requires multi-step reasoning and reliable answers.
Coding| High| Requires code understanding, generation, and debugging.
Chat / conversation| Medium| General conversational workloads usually do not require the most capable model.
Classification| Basic or Medium| Structured classification can often use smaller models, depending on task complexity.
Summarization| Basic or Medium| Straightforward summaries may use smaller models; complex documents may need stronger models.
Data extraction| Basic| Well-defined extraction tasks can often be handled by smaller models with structured outputs.

Evidence and Sources

Model placement should be informed by:

- Official model documentation from each provider.
- Published model capability descriptions.
- Public benchmark results, where relevant.
- Documented structured-output, reasoning, and coding capabilities.

Record the specific source used for each model placement in the project pricing or research records. Do not treat a provider's marketing description as independent benchmark evidence.

Where Judgment Was Used

Some task types do not have a single objectively correct model tier. For example:

- Basic classification may work with a Basic-tier model, but nuanced classification may require Medium.
- Simple summarization may use Basic, while long or technical documents may require Medium or High.
- Simple code completion may work with Medium, while complex debugging may require High.

These placements are product assumptions used to make recommendations. They are not guarantees of equivalent output quality.

Limitations

- Quality depends on the specific task, prompt, input data, and expected output.
- Model capabilities and pricing can change over time.
- Tier assignments are heuristic and should be validated with real workload evaluations.
- The optimizer does not guarantee that a lower-tier model will produce identical results.