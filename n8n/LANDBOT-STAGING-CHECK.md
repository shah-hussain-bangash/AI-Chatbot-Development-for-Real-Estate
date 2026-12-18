# Landbot to n8n to Odoo staging check

**Status** The [Landbot QA form test](../README.md#full-contact-payload-and-replay) verified receipt of all four mapped fields in n8n Cloud, including the leading `+` in the phone value. Replay produced the same payload. Missing email stopped at Landbot. The three connected Odoo cases below are still unrun.

## Select the test targets

Start with the verified form mappings in the unpublished Landbot QA agent. Use a dedicated n8n staging workflow with a CRM-only route. The single-node receiver used to verify the payload has no CRM connection. Confirm the Odoo test database and its integration account before connecting Odoo. Keep outbound notifications and customer delivery out of this test. Enter credentials through the platform's credential settings.

Record the public-safe labels for the QA bot, n8n test workflow and Odoo test database in the [run record](landbot-staging-run-template.json). Use the [broader staging plan](https://github.com/shah-hussain-bangash/n8n-ai-automation-portfolio/blob/ef9c55b43b2c7c14387845748d7862654012b66f/docs/STAGING-ACCEPTANCE.md) for deployment and delivery checks.

## Prepare one synthetic enquiry

| Field | Test value or rule |
| --- | --- |
| Enquiry marker | `LB-QA-<unique run suffix>`. Carry the same value from the QA request into the n8n record and Odoo test lead. |
| Name | `Synthetic Property Enquiry` |
| Email | `lb-qa-<unique run suffix>@example.invalid`. Use the same value for the replay. |
| Phone | `+12025550146`, stored and compared as text if passed through. No calls or texts. |

Before running, check the mappings against the actual QA bot fields and the n8n test receiver. Preserve the plus sign on the phone when it is mapped. Keep this check separate from the existing Google Sheets receipt and the separate website-to-Odoo rehearsal.

## Run and record the checks

| Check | Evidence to retain | Pass condition |
| --- | --- | --- |
| Create | QA request marker, matching n8n execution reference and an independent Odoo lookup. | One Odoo test lead contains the same marker and email. |
| Replay | Same input and marker, matching n8n execution reference and a second independent lookup. | The Odoo lead ID stays the same and the matching lead count stays at one. |
| Missing email | Result from the QA form or validated n8n input rejection, plus the Odoo count for a fresh negative-case marker if the request reaches n8n. | The input stops at the observed boundary and creates zero Odoo leads. |

If the QA form blocks the missing-email case before n8n, record it as a form-validation result. Verify the n8n rejection separately with a synthetic request to the approved test receiver before claiming downstream validation. If an execution fails or an Odoo result is uncertain, record the failure and inspect by marker before retrying.

Save only synthetic examples, redacted execution references and test record counts in GitHub. Keep credentials, private workflow URLs and customer details out of the report.

## Check the completed report

Run the offline report checker from the repository root with Node.js:

```bash
node n8n/check-staging-report.mjs n8n/landbot-staging-run-template.json
```

The unchanged template reports `not_run` and zero passing cases. Run the same command against a copy populated with actual observations after staging. Use `partial` if some cases passed and the rest remain unrun, or `fail` when a case failed.

A passing report requires identified test targets, outbound delivery disabled, and redacted references for each n8n execution and independent CRM lookup. The create and replay cases must identify the same CRM record alias. The missing-email case can pass only after an n8n rejection with zero new CRM leads. The checker validates the recorded fields. A reviewer still needs to inspect the referenced evidence.

The offline checker also runs in [GitHub Actions](../.github/workflows/landbot-staging-report.yml). To reproduce its synthetic regression cases from the repository root, run:

```bash
node --test n8n/check-staging-report.test.mjs
```

The test fixtures exercise the report checker without connecting to Landbot, n8n or Odoo.
