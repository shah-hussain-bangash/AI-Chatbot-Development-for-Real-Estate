# AI Real Estate Lead Management with Odoo

An n8n workflow for property enquiries. It checks Odoo for a matching lead, classifies the enquiry, drafts a follow-up, and asks for a Slack approval before email and WhatsApp delivery.

## Import into a test instance

1. Download [workflow.json](workflow.json) and import it into n8n. The export is inactive. The recorded tests used n8n 2.50.6.
2. Review the [configuration inventory](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/workflows/01-ai-real-estate-lead-management/CONFIGURATION.md) and [source project setup notes](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/tree/main/workflows/01-ai-real-estate-lead-management). Use test resources for Odoo, the model, Slack and both delivery providers. Start with the webhook path. The manual form needs field mapping before use, and the Power BI destination is a placeholder.
3. Send a synthetic enquiry to the test webhook and inspect the path through validation, duplicate lookup, lead creation or update, and approval. Use test endpoints or simulated providers for delivery.
4. Replay the enquiry with an explicit denial, then with the text value `"true"`. Check that both replays update the existing lead, return to review, and skip email and WhatsApp.
5. Submit a case with the email missing and verify that it stops before the first external call.

## Recorded test evidence

| Scenario | Recorded result |
| --- | --- |
| New enquiry, approved | Created one simulated CRM lead and reached the simulated email and WhatsApp endpoints. |
| Duplicate enquiry, denied | Updated the simulated lead and routed to review. |
| Duplicate enquiry, approval returned as text | Updated the simulated lead and routed to review. |
| Missing email | Stopped before calling any fixture endpoint. |

The [four-case approval execution report](approval-execution.json) matches the included export’s SHA-256 fingerprint. The [earlier three-case intake report](intake-execution.json) uses a previous export revision and covers required-name and required-email validation. Both reports used synthetic inputs and simulated services. Live Odoo, Slack approval and delivery receipts remain unverified.
