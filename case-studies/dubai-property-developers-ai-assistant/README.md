# Dubai Property Developers AI Assistant

The web chatbot provides an intake point for Dubai property enquiries. The builder showed four language options and paths intended for investors, agents, and plot owners. The evidence includes a published intake smoke test and a separate controlled run that followed a synthetic contact from the QA chatbot to a matching spreadsheet row.

## 1. Open the running project

[Open the published chatbot](https://landbot.pro/v3/H-3446704-1ISAPOU2TZOY18QJ/index.html). The visitor sees the Jennifer header and a form requesting name, email, and phone.

## 2. Review the configured workflow

| Component | What the builder showed |
| --- | --- |
| Language | English, Arabic, Chinese, and Russian options |
| Visitor role | Investor, agent, and plot owner |
| Enquiry options | Off-plan property, pooled investment, consultation, and live chat labels |
| AI routing | AI Agent block with Lead Complete and User Exit/Refusal outputs |
| Lead destination | Google Sheets add-row action |
| Dashboard activity | 148 chats and 21 finished as seen on 15 December 2026. The list displayed no date range. |

## 3. Review the recorded runtime output

The published page was opened on 15 December 2026. With all three fields empty, clicking Continue produced three “This field is required” messages. The form remained on screen. The image records the published chatbot's response.

![Published chatbot showing three required-field validation messages](evidence/required-field-validation.jpg)

[Read the test results](evidence/test-results.json).

## 4. Verify the lead from the unpublished QA copy

1. A dedicated Google Sheets file was created. The QA copy's add-row action was mapped to Name, Email, Phone, and Country. The picture choice and country question received answer fields, and the draft entered Live Preview.
2. The synthetic contact `QA Investor 20261215-01` submitted the intake on 15 December 2026 at about 11:01 Dubai time. Choosing **I am Investor** opened **Pool Investment**, **OFF-Plan**, and **Live Chat**.
3. The QA sheet contained one matching row at row 2. Name and email matched exactly. The submitted phone was displayed with `+` in the chat and stored as a number in the sheet. Country was blank because the route did not ask for it before inserting the row.

![QA chatbot showing the submitted synthetic contact and investor menu](evidence/qa-investor-conversation.jpg)

![QA spreadsheet showing the single matching synthetic lead at row 2](evidence/qa-spreadsheet-receipt.jpg)

## 5. Investor branches and AI behavior

The existing synthetic session was resumed in the unpublished QA preview on 15 December 2026.

| Path | Observation | Result |
| --- | --- | --- |
| Pool Investment | The builder connects the button to a Bot Jump labeled **Property Agent**. | Destination verified in the builder |
| OFF-Plan | The builder connects the button to a Bot Jump labeled **Investment Agent**. | Destination verified in the builder |
| Investor Live Chat | The button recorded the selection, then the conversation showed no response or handoff. The button's output has no connection in the builder. | Failed in QA |
| AI Assistant | The assistant greeted the visitor and offered Dubai neighborhoods. Selecting Dubai Marina led to a budget question in AED or USD. | Passed in QA |
| End-chat request | After “Please end this chat. No contact.” the AI route stopped prompting. The preview showed no closing acknowledgement. The QA sheet still had one lead row. | Stopped without acknowledgement |

![AI Assistant asks for a budget after Dubai Marina is selected](evidence/qa-ai-qualification.jpg)

![QA conversation ends after a request to stop](evidence/qa-ai-end-chat.jpg)

## 6. Receiving-agent previews

[Property Agent](../property-agent/README.md) reached the consultation phone prompt, and [Investment Agent](../investment-agent/README.md) reached the off-plan email prompt in separate QA copies. The Investment Agent then completed a separate controlled submission to the QA spreadsheet after the email and booking path was disconnected. The Property Agent copy also completed a consultation submission and wrote a matching row to the QA spreadsheet on an isolated route. The two cross-bot preview tests are recorded below. Sales inbox receipt remains pending.

## 7. Parent-to-receiver QA handoff

The parent QA draft was pointed at **Copy of Property Agent** and **Copy of Investment Agent**. After a builder refresh recovered the destination selector, both routes were applied and tested in Live Preview on 15 December 2026.

| Parent selection | Observed destination screen | Parent QA sheet |
| --- | --- | --- |
| Pool Investment | The receiving Property Agent showed its welcome message and current-offer, case-study, consultation, and live-chat choices. | One matching parent intake at row 6 |
| OFF-Plan | The receiving Investment Agent displayed Start Assessment. Selecting it opened the investment-type choices. | One matching parent intake at row 7 |

![Pool Investment reaches the Property Agent welcome menu](evidence/qa-parent-pool-handoff.jpg)

![OFF-Plan reaches the Investment Agent assessment](evidence/qa-parent-offplan-handoff.jpg)

The parent sheet receipts were generated by parent intake. The tests verified arrival in the receiving flows. A receiving submission from the same jump session and sales inbox receipt remain unverified. Each receiving agent already has a separate controlled spreadsheet receipt recorded in its case study.


## 8. Mobile and keyboard intake check

On 17 December 2026, the published Jennifer chatbot was checked in Chrome at a 390 × 844 CSS-pixel viewport. No contact details were entered.

| Check | Observed result |
| --- | --- |
| Form width | The document and viewport both measured 390 px. Name, Email, Phone and Continue were visible in the form. |
| Keyboard order | Tab moved from Name to Email, Phone and then Continue. Enter on Continue showed three required-field errors and returned focus to an input. |
| Accessible labels | All three inputs had visible captions. None had an associated HTML label, `aria-label` or `aria-labelledby`. |
| Validation associations | The visible error text was present. After validation, the inputs exposed no `aria-invalid`, `aria-describedby` or `aria-errormessage`. |

### QA builder follow-up

The Name, Email, and Phone captions originally used the **Help text** setting. The first attempt to move them to **Label** reverted after reload. On the second attempt, using the form editor’s **Apply** action saved all three labels. After a full reload, each field retained its label and **Required** setting, and the duplicate help text was empty.

| QA preview check | Observed result |
| --- | --- |
| Visible labels | Name, Email, and Phone appeared above the corresponding inputs in widget preview. |
| Accessible names | In both widget and full-page previews, all three textboxes were unnamed. The form exposed no HTML label elements. |
| Empty form | In full-page preview, submitting the empty form displayed three required-field messages. None of the three inputs exposed `aria-invalid`, `aria-describedby`, or `aria-errormessage`. The form exposed no alert or status role. |

The saved builder settings improved the placement of the visible labels. Accessible names and programmatic error associations remain unresolved in the rendered form. The test inspected the browser’s rendered form and did not verify screen-reader speech. No contact details were entered.
