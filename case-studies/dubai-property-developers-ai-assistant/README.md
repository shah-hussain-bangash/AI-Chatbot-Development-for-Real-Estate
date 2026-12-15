# Dubai Property Developers AI Assistant

This web chatbot is designed to route Dubai real estate enquiries by visitor role and intent. The first case study follows an investor enquiry from the opening screen through lead capture and receipt in a test sheet.

## Evidence recorded on 15 December 2026

| Check | Observation | Status |
| --- | --- | --- |
| Workspace listing | The project appeared as a web agent. The dashboard showed 148 chats and 21 finished chats. The listing did not show a date range or identify which chats were tests. | Observed |
| Flow design | The builder showed language options for English, Arabic, Chinese, and Russian, and role options for investor, agent, and plot owner. Visible route labels included off-plan, pooled investment, live chat, and consultation. | Configuration observed |
| AI and lead routing | The builder showed an AI Agent block with Lead Complete and User Exit/Refusal outputs. A Google Sheets add-row action was present. | Configuration observed |
| Preview | The last working version loaded and showed the Jennifer widget with required name, email, and phone fields. | Opening screen verified |
| Draft validation | Preview paused and reported two blocks needing setup. The builder showed four errors and displayed “destination cannot be empty” near the AI Agent outputs and Consultation Jump to block. | Draft blocked |
| Downstream delivery | Receipt of a synthetic lead in Google Sheets and any sales handoff remain to be demonstrated. | Pending |

## Controlled test

1. Use an isolated test copy of the bot and a test Google Sheet. Resolve missing destinations in the draft and confirm the preview loads the version under test.
2. Start a new preview and capture the opening screen. Complete lead capture using synthetic contact data. Follow the English investor / off-plan route and capture the response and confirmation.
3. Verify that the destination sheet receives exactly one matching row for the test run. Compare the expected and observed fields and record the run time. If the flow calls a separate handoff, verify receipt there as its own check.
4. Repeat with invalid required fields and with an exit or refusal. Record whether each path ends as expected and whether it creates a row.
5. Add cropped screenshots of the opening screen, the completed chat, and the matching test record. Keep customer information, account identifiers, and credentials out of the evidence.

The dashboard counts record chat activity. They do not establish qualified leads, consultations booked, or sales.
