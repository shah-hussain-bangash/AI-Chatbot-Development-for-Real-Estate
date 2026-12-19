# AI Chatbot Development for Real Estate

![AI-generated cover of the Dubai skyline at dusk framed by a chat bubble](assets/readme/dubai-chatbot-cover.webp)

A Landbot chatbot for Dubai property enquiries, with n8n workflow exports for AI replies and CRM lead handling.

[Open the web chatbot](https://landbot.pro/v3/H-3446704-1ISAPOU2TZOY18QJ/index.html) · [Browse the Landbot projects](project-inventory.md) · [Review n8n automations and execution evidence](n8n/README.md)

## Project at a glance

The chatbot captures Dubai property enquiries, routes investors to the relevant agent, and prepares lead data for workflow automation.

| Capability | Verified outcome |
| --- | --- |
| Published chatbot | Three required fields blocked an empty submission. [Demo and screenshot](#1-try-the-published-chatbot) |
| Investor routing | Pool Investment reached the Property Agent. Off-plan reached the Investment Agent in a separate QA session. [Handoff evidence](case-studies/dubai-property-developers-ai-assistant/README.md#7-parent-to-receiver-qa-handoff) |
| Lead field mapping | The first Investment Agent run wrote the wrong contact. Explicit field mappings corrected it, and a rerun produced one matching row in the QA sheet. [Before-and-after evidence](case-studies/investment-agent/README.md) |
| Landbot to n8n Cloud | The synthetic enquiry carried all four fields, preserved the phone prefix, and produced the same payload on replay. [Payload and replay results](#full-contact-payload-and-replay) |
| Odoo | A separate website-to-Odoo rehearsal verified CRM persistence. The Landbot-to-Odoo write and duplicate check are still pending. [Disposable-service evidence](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/docs/evidence/README.md#17-december-review-verification) |

### Verified intake behavior

```mermaid
flowchart TD
    Form["Landbot QA form"] --> Required{"Required fields present?"}
    Required -->|Yes| Webhook["Send mapped contact fields"]
    Webhook --> n8n["n8n Cloud test webhook"]
    Required -->|No| Error["Show required-field error"]
```

## 1. Try the published chatbot

1. Open the web chatbot and find the **Jennifer** contact form.
2. Keep **Name**, **Email**, and **Phone** blank and select **Continue**.
3. Check that the form stays open and displays required-field messages for all three inputs. Compare the result with the recorded output below. This exercise requires no lead submission.

![Published chatbot showing required-field validation for all three inputs](case-studies/dubai-property-developers-ai-assistant/evidence/required-field-validation.jpg)

## 2. Follow a property enquiry through QA

The parent assistant offers English, Arabic, Chinese, and Russian in its builder. In the recorded QA preview, investor leads could choose **Pool Investment** or **OFF-Plan**. A separate AI conversation asked for the visitor’s budget after they selected Dubai Marina.

| Project | Recorded result | Evidence |
| --- | --- | --- |
| Dubai Property Developers AI Assistant | A synthetic lead appeared once in a dedicated Google Sheet. Both investor branches reached their receiving bots in separate preview sessions. | [Case study and screenshots](case-studies/dubai-property-developers-ai-assistant/README.md) · [Test results](case-studies/dubai-property-developers-ai-assistant/evidence/test-results.json) |
| Property Agent | The Pool Investment route reached the receiving bot. A separate consultation test wrote one matching synthetic lead to the QA sheet. | [Consultation walkthrough and receipt](case-studies/property-agent/README.md) |
| Investment Agent | The OFF-Plan route reached the assessment. Correcting the contact-field mappings produced one matching synthetic lead in a separate QA run. | [Assessment, mapping correction and receipt](case-studies/investment-agent/README.md) |

1. Follow the [QA lead walkthrough](case-studies/dubai-property-developers-ai-assistant/README.md#4-verify-the-lead-from-the-unpublished-qa-copy) to see the chatbot input and matching spreadsheet receipt.
2. Check the [parent-to-receiver handoffs](case-studies/dubai-property-developers-ai-assistant/README.md#7-parent-to-receiver-qa-handoff) to see where each menu choice led.
3. Open each receiving agent’s case study to see its separate spreadsheet delivery test.

## 3. Review and reproduce the n8n work

![Concept illustration of a chat bubble, workflow connections, and a database](assets/readme/automation-illustration.webp)

*AI-generated concept illustration.*

| Project | Available evidence |
| --- | --- |
| EspoCRM Lead Management | Five local regression cases passed with synthetic leads and a simulated CRM. |
| [AI Real Estate Lead Management for Odoo](n8n/odoo-lead-management/README.md) | The importable workflow includes a matching four-case test report for duplicate handling and approval-gated delivery using simulated services. |

Start with the [n8n review and import guide](n8n/README.md), then download the [inactive EspoCRM workflow export](n8n/espocrm-lead-management/workflow.json) and compare your results with the [five-case regression report](n8n/espocrm-lead-management/regression-results.json).

### Separate website-to-Odoo rehearsal

A synthetic website enquiry exercised disposable n8n, Odoo, and Mailpit services. The rehearsal verified CRM persistence, approval of the exact draft, and recovery without a second send. [Hosted verification](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/main/docs/evidence/README.md#17-december-review-verification)

## 4. Repeat the Landbot-to-n8n webhook test

On 18 December 2026, the **Test the request** control in an unpublished Landbot QA copy sent a fixed synthetic JSON payload to an unpublished n8n Cloud Webhook node. Landbot displayed **HTTP 200** and `Workflow was started`. The n8n execution succeeded and displayed exactly **one received item** with the matching marker `LB-QA-20261218-01` and source `landbot-qa`.

1. Create an unpublished n8n workflow with a single **Webhook** trigger. Select **POST** and use **Test URL**.
2. In an unpublished Landbot QA copy, add a disconnected **Webhook** block. Set the method to **POST**, enter the n8n test URL, and enable **Customize Body**.
3. Use a JSON body such as `{"marker":"LB-QA-REPLAY-01","source":"landbot-qa"}`. In n8n choose **Listen for test event**, then in Landbot choose **Test the request**.
4. Confirm HTTP 200 in Landbot and compare the received marker with the request. The test listener closes after the event.

This check used the block tester with a fixed payload. It did not exercise the chat form's field mappings, write to CRM, or send notifications.

### Live Preview form submission

A separate unpublished QA agent connected a one-field **Forms** block to a **Webhook** block. The form stored the required marker in `qa_marker`. The webhook mapped `"marker": "@qa_marker"` and sent it to the n8n **Test URL**.

| Preview action | Observed result |
| --- | --- |
| Submit `LB-QA-FORM-20261218-01` | n8n received one item with the exact marker and `source: landbot-qa-form`. |
| Submit the form empty | Landbot displayed a required-field error. n8n remained waiting for its test event. |
| Submit `LB-QA-FORM-20261218-02` | A second n8n run received one item with the second exact marker and the same source. |

The two different input values verify that the marker came from the form. The test did not map name, email, or phone, connect an Odoo database, or send notifications.

### Full contact payload and replay

In the same unpublished QA agent, the form mapped the required marker, name, email, and phone into the webhook request. The n8n workflow still consisted of a single test Webhook trigger.

| Preview check | Observed result |
| --- | --- |
| Complete enquiry | n8n received one item with marker `LB-QA-CONTACT-20261218-01`, the synthetic name and email, and the phone value with its leading `+` intact. |
| Missing email | Landbot displayed the required-field error under Email, and the n8n test listener stayed waiting. |
| Replay with the same complete values | A second test execution received one item with the same four input values. |

![Cropped n8n execution output showing the synthetic marker, name, email, phone with its leading plus sign, and Landbot source](assets/readme/n8n-qa-replay-payload.jpg)

*Saved n8n test execution. The crop shows the synthetic request body.*

The replay checks that Landbot sends a consistent payload. CRM deduplication still needs an approved Odoo test database and an independent CRM lookup after each submission. No outbound notification was connected.

## 5. Review the remaining verification

- The investor **Live Chat** button stopped after recording the selection in QA. Its output was disconnected in the builder.
- The standalone Investment Agent QA preview accepted **USD 350,000**. The same value failed after the parent chatbot’s off-plan jump, which still enforced **USD 99,999**. [Same-session retest](case-studies/investment-agent/README.md#parent-to-agent-budget-retest)
- A receiving-agent submission completed within the same parent-to-receiver session, receipt in the sales inbox, and booking confirmation remain unverified.
- Verify that the mapped enquiry creates exactly one record in an approved Odoo test database and that a replay keeps the same CRM record ID.

Use the [Odoo staging checklist](n8n/LANDBOT-STAGING-CHECK.md) to run the CRM checks and capture the results.
