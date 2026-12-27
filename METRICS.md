METRICS.md

1. North Star Metric

Qualified Leads per 100 Completed Analyses

This measures how effectively AI Model Optimizer converts users who complete a cost analysis into potential business opportunities.

A qualified lead is a user who submits an email address and provides useful business context, such as company, role, or monthly AI spending range.

I chose this metric because AI Model Optimizer is a lead-generation product, not a daily-use productivity application. Customers may only need cost optimization analysis a few times a year. Therefore, daily active users would not accurately measure product success.

The goal is to help users understand their AI spending, identify potential savings, and generate meaningful business leads.

2. Three Input Metrics

1. Analysis Completion Rate

Percentage of users who start entering workloads and successfully reach the results page.

This indicates whether the analyzer is understandable and easy to use.

2. Lead Capture Conversion Rate

Percentage of users who complete an analysis and subsequently submit their contact information.

This measures how effectively the results experience encourages users to share their details.

3. Qualified Lead Rate

Percentage of submitted leads that include useful business information, such as company, role, or spending range.

This helps distinguish potentially valuable business opportunities from simple email submissions.

3. What I Would Instrument First

I would initially track these events:

- "analysis_started"
- "analysis_completed"
- "report_shared"
- "lead_form_viewed"
- "lead_submitted"

I would also record timestamps, report IDs, and lead submission outcomes where appropriate.

These events would help identify where users leave the analysis process and which product interactions contribute to lead generation.

I would avoid collecting unnecessary personal information and would use privacy-conscious analytics.

4. What Number Would Make Me Change Direction?

If fewer than 5 qualified leads are generated per 100 completed analyses after collecting enough data from at least 200 completed analyses, I would reconsider the conversion experience.

I would investigate whether users understand the savings recommendations, trust the pricing estimates, or see enough value in sharing their contact details.

I would then experiment with clearer savings explanations, stronger calls to action, and more useful shareable reports.

The threshold is an initial product hypothesis, not an established industry benchmark. It would be revised based on actual conversion data and customer feedback.