# Investment Agent

**QA run on 15 December 2026.** This is the configured destination for **OFF-Plan** in the [parent assistant](../dubai-property-developers-ai-assistant/README.md).

1. Opened the separate copy in Live Preview. Selected **Start Assessment** and **Off-Plan Investment**.
2. Entered a synthetic budget of USD 350,000. The preview rejected it with “Maximum value is 99999.” USD 99,999 passed and opened the timeline question.
3. Selected **Within 3 Months** and entered **Long-term capital growth**. The bot continued to contact intake and accepted a synthetic name and phone number.
4. Stopped at the email prompt. The copy retained the existing Google Sheets, email, and Calendly actions. No final submission, sales email, or booking was attempted.

The budget limit blocks any entry above USD 99,999. Confirm the intended limit before changing it.

![Investment Agent rejects a budget above USD 99,999](evidence/budget-validation.jpg)

![Investment Agent reaches the final email field](evidence/off-plan-intake.jpg)
