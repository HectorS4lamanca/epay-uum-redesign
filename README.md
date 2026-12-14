# ePay UUM Redesign Prototype

A user-centred redesign of the UUM ePay online payment flow, built as a clickable HTML prototype for a human factors experiment comparing it with the original site.

Human Factors Engineering (STTHK3123) · Universiti Utara Malaysia

## What was improved

| Area | Redesign |
|---|---|
| IC / passport entry | MyKad / Passport selector with IC number validation |
| Country (240-item drop-down) | Type-ahead country box (accepts short forms such as UK, USA) |
| Progress through the 4 steps | Floating progress bar that stays visible while scrolling |
| Payment categories | Search box and short descriptions for each category |
| Form errors | Inline checks for postcode, email and required fields |
| Past payments | Payment status page with history, filters, status timeline and sample receipt |
| Confirmation page | Colour-coded summary cards, each with an Edit button |

Each change is linked to human factors principles such as error prevention, recognition over recall, and visibility of system status. See **[DESIGN_NOTES.md](DESIGN_NOTES.md)**.

## Experiment-ready

- Same task, steps and required fields as the original site, so the two can be compared fairly
- Supports self-payment and third-party payment tasks
- Clear points for measuring task time, errors and task success
- Runs fully offline; no real payment is made and nothing typed is sent anywhere

## Tech stack

HTML, CSS, JavaScript (no frameworks), session storage

## Run it yourself

Open `index.html` in Chrome or Edge. Use **Clear entered data** in the footer to reset between participants.
