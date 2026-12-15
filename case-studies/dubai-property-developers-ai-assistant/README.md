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

## 5. Remaining checks

The verified scope is intake, spreadsheet receipt, and arrival at the investor menu. The test stopped at that menu. The off-plan and pooled investment branches, AI answers, refusal path, and any sales handoff still need controlled tests. The QA draft remained unpublished.
