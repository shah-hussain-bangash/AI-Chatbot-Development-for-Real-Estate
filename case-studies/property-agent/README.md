# Property Agent

**QA run on 15 December 2026.** This is the configured destination for **Pool Investment** in the [parent assistant](../dubai-property-developers-ai-assistant/README.md).

1. Opened the separate copy in Live Preview. The welcome menu offered Current Offer, Case Study, Consultation, and Live Chat.
2. Selected **View Current Offer**. The response displayed placeholder copy (“Text body”) and a link whose configured destination was a Manarina pooled-investment PDF. The link destination was read from the button, and the PDF itself was outside this run.
3. Returned to the menu and selected **Book A Free Consultation**. The bot accepted a synthetic name and email, then asked for a phone number with country code. The phone was withheld because the copy retained the configured email, Sheets, webhook, and Calendly actions. No final submission or booking was attempted.

![Property Agent current-offer response with placeholder copy](evidence/current-offer.jpg)

![Property Agent consultation reaches the final phone field](evidence/consultation-intake.jpg)
