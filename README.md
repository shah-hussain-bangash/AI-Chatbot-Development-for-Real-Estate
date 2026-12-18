# AI Chatbot Development for Real Estate

This portfolio documents a Dubai property enquiry chatbot built in Landbot and real n8n automations for AI replies and CRM lead handling. It includes a published web demo, recorded QA output, importable EspoCRM and Odoo workflows, and the results of controlled tests.

[Open the web chatbot](https://landbot.pro/v3/H-3446704-1ISAPOU2TZOY18QJ/index.html) · [Browse the Landbot projects](project-inventory.md) · [Review n8n automations and execution evidence](n8n/README.md)

## Review the evidence

| What to verify | Where it ran | Evidence |
| --- | --- | --- |
| Required name, email, and phone fields | Published Landbot demo | [Validation screenshot](case-studies/dubai-property-developers-ai-assistant/evidence/required-field-validation.jpg) |
| AI asks for a budget after Dubai Marina is selected | Landbot QA preview | [Conversation screenshot](case-studies/dubai-property-developers-ai-assistant/evidence/qa-ai-qualification.jpg) |
| One matching synthetic enquiry reaches Google Sheets | Landbot QA preview and test spreadsheet | [Spreadsheet receipt](case-studies/dubai-property-developers-ai-assistant/evidence/qa-spreadsheet-receipt.jpg) · [Test results](case-studies/dubai-property-developers-ai-assistant/evidence/test-results.json) |
| Duplicate handling and approval-gated replies | Local n8n with simulated services | [Odoo workflow and test report](n8n/odoo-lead-management/README.md) |

The Landbot runs and n8n rehearsals are separate. The [staging walkthrough](n8n/LANDBOT-STAGING-CHECK.md) lists the checks for a direct Landbot → n8n → Odoo handoff.

## 1. Try the published chatbot

1. Open the web chatbot and find the **Jennifer** contact form.
2. Keep **Name**, **Email**, and **Phone** blank and select **Continue**.
3. Check that the form stays open and displays required-field messages for all three inputs. Compare the result with the recorded output below. This exercise requires no lead submission.

![Published chatbot showing required-field validation for all three inputs](case-studies/dubai-property-developers-ai-assistant/evidence/required-field-validation.jpg)

The [mobile keyboard check](case-studies/dubai-property-developers-ai-assistant/README.md#8-mobile-and-keyboard-intake-check) confirmed the form fits a 390 px viewport and flagged missing accessible links between fields, labels and validation errors.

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

| Project | Available evidence |
| --- | --- |
| EspoCRM Lead Management | Five local regression cases passed with synthetic leads and a simulated CRM. |
| [AI Real Estate Lead Management for Odoo](n8n/odoo-lead-management/README.md) | The importable workflow includes a matching four-case test report for duplicate handling and approval-gated delivery using simulated services. |

Start with the [n8n review and import guide](n8n/README.md), then download the [inactive EspoCRM workflow export](n8n/espocrm-lead-management/workflow.json) and compare your results with the [five-case regression report](n8n/espocrm-lead-management/regression-results.json).

### Connected n8n and Odoo rehearsal

A separate website-enquiry rehearsal used disposable n8n, Odoo and Mailpit services. It independently verified the Odoo record, approved an exact draft, and recovered from a lost receipt and an interrupted sender without a second send. [Case study](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/examples/website-enquiry/CASE-STUDY.md) · [Recorded recovery results](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/examples/website-enquiry/operator-reconciliation-native.json)

The [separate n8n Cloud intake run](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/e0164d183ae127d1b2f75913e974ece34a2a5e40/docs/evidence/2026-12-16/n8n-cloud-intake-dry-run.md) accepted one valid synthetic enquiry and rejected two invalid inputs. It exercised the intake checks with Odoo disconnected.

## 4. Review the remaining verification

- The investor **Live Chat** button stopped after recording the selection in QA. Its output was disconnected in the builder.
- The Investment Agent rejected budgets above **USD 99,999** in QA.
- A receiving-agent submission completed within the same parent-to-receiver session, receipt in the sales inbox, and booking confirmation remain unverified.
- A direct Landbot-to-n8n handoff and cloud delivery to CRM or customer channels remain unverified.
