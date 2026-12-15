# Property Agent

**QA run on 15 December 2026.** This is the configured destination for **Pool Investment** in the [parent assistant](../dubai-property-developers-ai-assistant/README.md).

1. Opened the separate copy in Live Preview. The welcome menu offered Current Offer, Case Study, Consultation, and Live Chat.
2. Selected **View Current Offer**. The response displayed placeholder copy (“Text body”) and a link whose configured destination was a Manarina pooled-investment PDF. The link destination was read from the button, and the PDF itself was outside this run.
3. Returned to the menu and selected **Book A Free Consultation**. The bot accepted a synthetic name and email, then asked for a phone number with country code. The phone was withheld because the copy retained the configured email, Sheets, webhook, and Calendly actions. No final submission or booking was attempted.

![Property Agent current-offer response with placeholder copy](evidence/current-offer.jpg)

![Property Agent consultation reaches the final phone field](evidence/consultation-intake.jpg)

## Controlled consultation delivery test

1. In the Property Agent QA draft, connected the final phone field directly to the **QA Leads** add-row action. Verified the old booking route was disconnected from that field and the spreadsheet outputs reached only terminal messages. Sales email, booking, and the webhook were outside the tested path.
2. Mapped the actual chatbot answers `user_name`, `user_email`, and `user_phone` into Name, Email, and Phone. Opened Live Preview and submitted `QA Property 20261215-01` through **Book A Free Consultation**.
3. The chatbot displayed its confirmation. The QA spreadsheet had exactly one matching record in `A1:D12`, at row 5. The name and email matched exactly. The phone matched the submitted digits and was stored as text.

![Property Agent confirms the synthetic consultation request](evidence/qa-consultation-submission.jpg)

![QA spreadsheet showing the matching Property Agent test contact at row 5](evidence/qa-consultation-sheet-receipt.jpg)

The QA run verifies consultation intake and spreadsheet receipt. The confirmation text mentions advisor contact. No advisor receipt or booking was part of this run.
