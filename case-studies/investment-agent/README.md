# Investment Agent

**QA run on 15 December 2026.** This is the configured destination for **OFF-Plan** in the [parent assistant](../dubai-property-developers-ai-assistant/README.md).

1. Opened the separate copy in Live Preview. Selected **Start Assessment** and **Off-Plan Investment**.
2. Entered a synthetic budget of USD 350,000. The preview rejected it with “Maximum value is 99999.” USD 99,999 passed and opened the timeline question.
3. Selected **Within 3 Months** and entered **Long-term capital growth**. The bot continued to contact intake and accepted a synthetic name and phone number.
4. Stopped at the email prompt. The copy retained the existing Google Sheets, email, and Calendly actions. No final submission, sales email, or booking was attempted.

The budget limit blocks any entry above USD 99,999. Confirm the intended limit before changing it.

![Investment Agent rejects a budget above USD 99,999](evidence/budget-validation.jpg)

![Investment Agent reaches the final email field](evidence/off-plan-intake.jpg)

## Controlled delivery test

1. In the Investment Agent test copy, redirected the add-row action to the dedicated **QA Leads** tab. Disconnected the spreadsheet success output from email. The booking branch is downstream of email and was unreachable through this path.
2. Submitted a synthetic off-plan contact. The spreadsheet created a row, but it repeated the earlier parent-assistant contact. The spreadsheet action was reading default contact fields while the chatbot collected distinct contact variables.
3. Remapped Name to `user_name`, Email to `user_email`, and Phone to `user_whatsapp`. Reran the flow with a new test ID and verified exactly one matching record in `QA Leads!A1:D12`. Row 4 contained the submitted name, email, and phone digits. The phone was stored as text. The earlier mismatched row was retained as test evidence.

![Corrected QA form submission](evidence/qa-corrected-submission.jpg)

![QA spreadsheet showing the earlier mismatched row and the corrected result](evidence/qa-corrected-sheet-receipt.jpg)

This run verifies Investment Agent intake through spreadsheet receipt. Sales email and booking were outside the configured QA path.

## QA budget retest

On 19 December 2026, the unpublished Investment Agent copy had a configured maximum of USD 99,999. The QA ceiling was raised to USD 1,000,000 to test the numerical validation.

| Synthetic input | Observed result |
| --- | --- |
| USD 1,000,001 | The field displayed `Maximum value is 1000000` and stayed on the budget question. |
| USD 350,000 | The bot accepted the value and displayed the investment timeline choices. |

The test stopped at the timeline question. USD 1,000,000 was selected for QA. Confirm the business ceiling before publishing any change to the live agent.

## Parent-to-agent budget retest

On 19 December 2026, a synthetic parent QA enquiry reached the **Copy of Investment Agent** through **I am Investor → OFF-Plan → Start Assessment → Off-Plan Investment**. The parent builder showed that copy as the selected jump target.

| Test entry point | Observed budget behavior |
| --- | --- |
| Investment Agent QA draft | The saved maximum was USD 1,000,000. Its standalone preview accepted USD 350,000 in the earlier retest. |
| Parent Live Preview after the jump | The receiving prompt rejected USD 350,000 and displayed `Maximum value is 99999`. |

The two paths used different validation limits. The test stopped at the budget prompt before the receiving agent collected contact details.

A follow-up check found no entries in the QA copy's **Publish history**. Landbot documents that Live Preview uses the current draft, that web share links use the most recently published version, and that a Jump to block may require its destination to be published. Those details do not identify the receiving version loaded by this specific jump. [Preview and share-link behavior](https://help.landbot.io/article/btoq6qbvwd-how-to-test-your-bot) · [Jump to troubleshooting](https://help.landbot.io/article/sob0maxp7b-fix-problems-with-the-landbot-mcp-and-plugin)

### Isolated receiver prepared

A separate unpublished QA receiver contains only a numerical prompt and a confirmation message labeled `Receiver version A`. It has no contact fields or external integrations. Its standalone preview rejected USD 1,000,001 and accepted USD 350,000.

A separate unpublished QA parent contains one test button and a **Jump to** block pointed at this receiver. After saving the selection, Landbot disabled the parent preview and flagged the jump with `Wrong connection: check the blinking block`. The receiver was still unpublished at the time of this check. The original parent route was unchanged. The isolated runtime jump and the same-session spreadsheet result remain pending.
