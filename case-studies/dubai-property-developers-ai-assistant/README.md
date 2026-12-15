# Dubai Property Developers AI Assistant

The web chatbot provides an intake point for Dubai property enquiries. The builder showed four language options and paths intended for investors, agents, and plot owners. The portfolio test follows an investor enquiry from published intake to a synthetic lead received in a test sheet.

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

## 4. Complete the downstream test

An unpublished QA copy was created. It inherited the existing Google Sheets destination, and Preview was disabled in its builder. The original draft's preview reported two blocks needing setup and showed the last working version. Its builder showed four errors, with missing-destination messages visible near the AI Agent outputs and the consultation Jump to block.

1. Repair the missing destinations in the QA copy and confirm Preview loads the intended version.
2. Connect a dedicated QA sheet and verify the copy points to that destination.
3. Run one synthetic investor enquiry through the off-plan path. Capture the chatbot response and compare the submitted values to exactly one matching sheet row.
4. Check the refusal path and separately verify any human handoff if the tested branch triggers one.

The recorded smoke test covers page load and required-field validation. Lead delivery, AI answer quality, and sales handoff are pending.
