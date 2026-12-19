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

## 2. Import and test the Odoo workflow

Follow the [Odoo project guide](odoo-lead-management/README.md) to import the inactive workflow and verify how approval controls delivery. The guide links the importable export to the four recorded approval scenarios and an earlier intake test.

### Reproduce the separate website-to-Odoo rehearsal

1. Follow the [disposable service setup](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/examples/website-enquiry/README.md#run-locally) to start the synthetic form, n8n gateway and Odoo database.
2. Follow the [approval rehearsal](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/examples/website-enquiry/APPROVAL-REHEARSAL.md#reproduce) to preview and approve the exact draft for the independently verified CRM record.
3. Follow the [terminal recovery walkthrough](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/examples/website-enquiry/APPROVAL-REHEARSAL.md#reconcile-from-the-terminal) and compare the result with the [archived report](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/examples/website-enquiry/operator-reconciliation-native.json). Both recovery scenarios left the Mailpit inbox count unchanged during reconciliation.

The connected rehearsal begins with its own website form and uses synthetic leads and local SMTP. The [integration pull request](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/pull/29) carries the implementation and test evidence.

The [Landbot case studies](../project-inventory.md) record chatbot intake and spreadsheet receipts. A separate unpublished QA agent sent the [full contact payload and replay](../README.md#full-contact-payload-and-replay) to an n8n Cloud test webhook. Connected Odoo persistence remains pending.

## 3. Verify the Landbot handoff in staging

### Observed on 17 December 2026

| Surface | Observation | What it verifies |
| --- | --- | --- |
| Published Jennifer chatbot | Selecting **Continue** with Name, Email and Phone blank showed a required-field message under all three inputs. The form remained open. | Published form validation |
| Website Enquiry CRM staging draft | The n8n editor showed synthetic fixtures. Its staging note identified the Odoo nodes as disconnected, deactivated and without assigned credentials. | Test fixture setup visible in the editor |

This inspection did not submit an enquiry or run the staging workflow. The Odoo nodes remained disconnected during that inspection.

### Recorded n8n Cloud intake dry run

On 16 December 2026 a manual execution in an unpublished n8n Cloud workflow accepted one valid synthetic enquiry and rejected two inputs, one with a missing email and one outside the synthetic email domain. The [saved execution and screenshots](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/e0164d183ae127d1b2f75913e974ece34a2a5e40/docs/evidence/2026-12-16/n8n-cloud-intake-dry-run.md) show both branches. The [exported canvas](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/e0164d183ae127d1b2f75913e974ece34a2a5e40/examples/website-enquiry/n8n-cloud-intake-dry-run.json) shows that the three Odoo nodes and the duplicate decision were disabled and unreachable from the manual trigger. This run verifies the intake guard in n8n Cloud. It did not start in Landbot or write to Odoo.

### Evidence needed for a connected result

Use the [Landbot staging walkthrough](LANDBOT-STAGING-CHECK.md) and its [unrun result template](landbot-staging-run-template.json) to capture the create, replay and missing-email results.

1. Choose a separate Landbot QA bot, a test n8n workflow and an approved Odoo test database. Route only synthetic data to these destinations.
2. Use a unique synthetic enquiry ID and verify that the Landbot QA request reaches the expected n8n execution.
3. Independently read the matching Odoo record in the test database. Repeat the same enquiry ID and verify that no second lead is created.
4. Record the observed result for each step, including any failure. Archive only sanitized evidence without webhook URLs, credentials or customer details.

[Existing staging acceptance plan](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/docs/STAGING-ACCEPTANCE.md)
