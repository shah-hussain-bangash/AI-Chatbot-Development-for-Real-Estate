# n8n automations for real estate enquiries

This guide covers two projects from the [n8n AI Automation Portfolio](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio): EspoCRM lead handling and Odoo lead qualification with approval-gated follow-up.

## 1. Import the EspoCRM workflow into a test instance

1. Download [workflow.json](espocrm-lead-management/workflow.json) and import it from the workflow editor’s **Import JSON** action. The export is inactive and the recorded regression used **n8n 2.50.6**. [n8n import documentation](https://docs.n8n.io/build/manage-workflows/export-and-import/#from-the-editor-ui-menu)
2. Use a test CRM and test credentials. Follow the [configuration inventory](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/workflows/20-espocrm-lead-management/CONFIGURATION.md) to replace CRM host and key placeholders, Slack targets, Brevo sender and WhatsApp resources. Review the node versions, CRM field mappings and opportunity lookups before enabling those paths.
3. Test using synthetic lead data. For the intake regression, route CRM requests to a test stand-in and keep AI, approval and outbound nodes outside the tested path.
4. Submit each scenario below. Compare the CRM request sequence and the execution status with the [recorded regression results](espocrm-lead-management/regression-results.json).

| Input | Recorded CRM requests |
| --- | --- |
| New lead | `GET`, then `POST` |
| Replay of an existing lead | `GET`, then `PUT` |
| Replay with quotation marks in its message | `GET`, then `PUT` |
| Missing email | No CRM requests |
| New lead with quotation marks in its message | `GET`, then `POST` |

All five scenarios passed in local n8n with a simulated EspoCRM API. The original local test exposed a JSON error when an enquiry contained quotation marks. The updated export serializes the interpolated values before sending them to the CRM. See the [before-and-after report](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/docs/evidence/2026-12-14/espocrm-lead-management.json) and [recorded test-output image](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/docs/images/execution-evidence/espocrm-lead-management.png).

The [source EspoCRM project](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/tree/main/workflows/20-espocrm-lead-management) maintains the export and configuration guide. The exact workflow and regression report are included here for review and import.

## 2. Review the related Odoo project

The [AI Real Estate Lead Management workflow](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/tree/main/workflows/01-ai-real-estate-lead-management) covers a webhook enquiry, Odoo duplicate checks, AI classification and drafting, and Slack approval before email or WhatsApp delivery. Its [intake evidence](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/workflows/01-ai-real-estate-lead-management/intake-execution.json) and [approval evidence](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/workflows/01-ai-real-estate-lead-management/approval-execution.json) show local tests with synthetic enquiries and simulated services.

The [Landbot case studies](../project-inventory.md) record chatbot intake and spreadsheet receipts. A runtime connection between those bots and these n8n workflows remains unverified.
