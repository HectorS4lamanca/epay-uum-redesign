# ePay UUM Redesign Prototype — Design Notes

STTHK3123 Human Factors Experimental Design · Usability Evaluation and Interface Redesign of the ePay UUM System

## How to open

1. Unzip the folder and open `index.html` in Chrome or Edge. It works offline. Only the Terms & Conditions and "Payment via ePay UUM" PDFs link to the live site.
2. Before each participant, click **Clear entered data** in the footer, or **Start a new payment** on the final page.
3. No real payment is made. What a participant types stays in that browser tab (session storage) and is never sent anywhere.

## Files (one HTML file per screen)

| File | Screen |
|---|---|
| `index.html` | Homepage |
| `other-payment.html` | Other Payment: choose a category |
| `payment-info.html` | Step 1: Payment Information |
| `payer-info.html` | Step 2: Payer Information (self or third party) |
| `confirmation.html` | Step 3: Payment Confirmation (with the Tax Relief pop-up) |
| `submission.html` | Step 4: Payment Submission |
| `complete.html` | End of prototype (where the live site would go to FPX or card) |
| `check-status.html` | Check Payment Status: look up payments with email + IC/passport (no database) |
| `payment-history.html` | Payment history: status of each payment, filters, details and progress timeline |
| `receipt.html` | Sample receipt for a successful payment (clearly marked as a prototype sample) |
| `service.html` | Placeholder for original services outside the test (FIMS, New Student, Alumni, bank guides) |
| `css/style.css` | The single shared stylesheet |
| `js/data.js` | All content copied from the original system, plus every item marked **[ASSUMED]** for checking |
| `js/app.js` | Shared behaviour: saving data between pages, validation, stepper, review, CAPTCHA |

---

## A. Proposal alignment review

The redesign targets the five concerns in the proposal:

| Proposal concern | What the redesign does |
|---|---|
| 1. Too many choices and unclear payment paths on the homepage | The homepage has four task cards (Current Student, New Student, Other Payment, Alumni), each with one main button. Requery is a separate strip. Guides, contacts and banks are grouped under "Help and support". |
| 2. Difficulty finding the correct payment category | The 13 categories sit in 4 labelled groups. Each card has a short description and its original menu name, and a search box filters them. |
| 3. Unclear form instructions | Labels sit above the fields, and every field is tagged "Required" or "Optional" in words. Short hints and examples sit under the fields. |
| 4. Input mistakes and human errors | Inline validation includes a real IC (MyKad) check, error messages appear next to each field, and an error summary links to each problem. |
| 5. Memory load and understanding the process | The 4-step stepper shows where the user is, a summary panel appears on every step, the review page has Edit links, and notices appear where they matter. |

**Decisions that go beyond the original system** (please confirm they are acceptable for the study):

- A MyKad / Passport selector before the IC/Passport No. field, with validation of the IC number.
- The "Who are you paying for?" question moved to the top of Step 2 (the same Yes/No choice as the original).
- A search box and short descriptions on the category page.
- Staff/Matric No. is required when shown, and it also appears in the third-party section for student, staff or alumni types.
- A Malaysian postcode check (5 digits) and an email format check.
- A final "complete" page, because the prototype cannot go to a real payment gateway.

Staff and alumni payer types are kept because the original system has them. This does not change who takes part in the study.

---

## B. Original feature preservation checklist

Status: **Kept** = present and working · **Kept (placeholder)** = present, opens an explanation page because it is outside the test · **Verify** = see the list at the end

### Homepage

| Original feature | Where it is now | Status |
|---|---|---|
| Current Student: Student FIMS portal button + note (card/FPX/bill payment/bill presentment, real-time update) | Home, "Current Student" card | Kept (placeholder) |
| New Student: Bank Islam Bill Presentment, CIMB Clicks Bill Payment, Maybank2u Bill Payment, Debit/Credit Card, FPX + T+1 note | Home, "New Student" card | Kept (placeholder) |
| Requery Transaction: Check Payment Status | Home strip + header menu → `check-status.html` → `payment-history.html` | Kept, working with sample data (no database) |
| Alumni (Ex-Student): Debt Settlement | Home, "Alumni" card | Kept (placeholder) |
| Other Payment section | Home card + header menu | **Kept, fully working** |
| Banks Supported for FPX (33 banks, incl. "not available for retail" notes) | Help and support: badge preview + expandable list with search | Kept (coloured code badges instead of the banks' logos) |
| Guides & Policy (3 guides, Terms & Condition, Privacy Policy) | Help and support + footer | Kept · 3 links **Verify** |
| Contact Us: Bursary, UUMIT, Bank Islam, Contact List | Help and support | Kept · Contact List **Verify** |

### Other Payment category page

| Original feature | Where it is now | Status |
|---|---|---|
| All 13 categories | 4 groups of cards; each card shows the original menu name | Kept |
| Note 1: tuition fees / outstanding balance → Student FIMS portal | "Before you start" card, point 1 | Kept |
| Note 2: recheck within 24 hours (working days) | "Before you start" point 2 + complete page | Kept |
| Note 3: no matric number → Payer Type PUBLIC | "Before you start" point 3 + hint under Payer Type | Kept |
| Left category menu on every step | "Change" link on Step 1 + breadcrumb | Kept (different form) |

### Step 1 – Payment Information

| Original field | Status |
|---|---|
| Payment Category (read-only) | Kept, with a "Change" link |
| Payment Type* | Kept · options **Verify** (only WAKAF known) |
| Payment For (optional) | Kept · options **Verify** (only TABUNG WAKAF UUM known) |
| Payment Description* | Kept · 100-character limit **Verify** |
| Payment Amount (RM)* | Kept |
| NOTE: fill in all fields for reconciliation and receipt | Kept on all 4 steps |

### Step 2 – Payer Information

| Original field | Status |
|---|---|
| Payer Type* | Kept · full list **Verify** |
| Staff/Matric No. (appears for student/staff/alumni) | Kept, appears beside Payer Type |
| Name*, IC/Passport No.*, Email Address* ("receipt will be sent to this email"), Phone Number | Kept |
| Pay for other person/third party? Yes / No | Kept as "Myself" / "Someone else (third party)" |
| Third party Type*, Name*, IC/Passport No.*, Email, Phone, "included in receipt" note | Kept |
| Address 1, Address 2, Postcode, City, State, Country | Kept (optional, as in the original) |

### Step 3 – Payment Confirmation

| Original feature | Status |
|---|---|
| Review of all payment, payer and address details | Kept, grouped into sections with Edit links |
| Tax Relief Claim Checking pop-up (name, IC/passport/company reg. no., address) | Kept. Buttons: "Add missing information" / "Proceed without tax relief claim" |
| Prev / Next | Kept |

### Step 4 – Payment Submission

| Original feature | Status |
|---|---|
| Payment Mode: FPX (default) or Debit/Credit Card | Kept |
| Amount, Service Charge, Total Amount; FPX charge RM0.50 | Kept · card charge **Verify** |
| CAPTCHA with refresh | Kept |
| "I agree with Terms & Condition…" checkbox | Kept |
| Prev / Submit | Kept. Submit ends the prototype instead of going to FPX |

---

## C. HFE design rationale

| # | Change | Original problem | HFE principle | Expected effect |
|---|---|---|---|---|
| 1 | Four task cards by user group, one main button each; help, banks and contacts moved below | Eight sections compete equally | Visual hierarchy, Hick's law, proximity | Faster to find the right path |
| 2 | Bank logo wall → a row of small bank badges plus a collapsed, searchable list | 33 logos take a large area | Visual hierarchy | Less clutter, banks still easy to find |
| 3 | Categories in 4 groups, with descriptions, original names and search | Long uppercase menu with similar names | Hick's law, recognition over recall, similarity | Fewer wrong categories |
| 4 | Selected card turns blue with a tick; a bar shows "Selected: …" | Weak sign of what is selected | Feedback, visibility of status | Users can see their choice |
| 5 | "Tax relief claim available" / "No tax exemption" tags | The two Donation/Sponsorship categories are easy to confuse | Error prevention | Fewer wrong donation choices |
| 6 | Numbered "Before you start" notes | Large notice panels, hard to read | Readability, visual hierarchy | Notes are read, not skipped |
| 7 | Stepper with Completed / Current / Upcoming, in words and colour; completed steps clickable | Step tabs look the same | Visibility of system status, user control | Users know where they are |
| 8 | Labels above fields; "Required" / "Optional" in words | Asterisks only; labels far from inputs | Proximity, consistency, do not rely on colour or symbols alone | Fewer missed fields |
| 9 | Hints and examples under fields; "RM" prefix; amount tidied to 2 decimals | Little input guidance | Recognition over recall | Fewer format mistakes |
| 10 | IC check: 12 digits, real birth date, valid place-of-birth code, MyKad/Passport choice, auto-formatting, birth date shown back | IC not validated | Error prevention, feedback | Typing mistakes caught before submission |
| 11 | Staff/Matric No. appears beside Payer Type only when needed, with a clear label (Matric No. / Staff No.) | Field appears without explanation | Progressive disclosure, proximity | Less confusion |
| 12 | "Who are you paying for?" as two clear cards at the top of Step 2 | Third-party question easy to miss | Visibility, mapping | Right path for third-party payment |
| 13 | Tax relief warning in Step 2; pop-up shows what is provided and what is missing | Pop-up appears as a surprise at Step 3 | Error prevention, recognition | Fewer interruptions |
| 14 | Summary panel on every step; review page with Edit links | Users must remember what they typed | Recognition over recall, user control | Lower memory load |
| 15 | Data kept when moving Back / Next or using Edit | — | User control and freedom | No re-typing |
| 16 | Error summary at the top plus a message next to each field; both update as errors are fixed | Errors not explained | Feedback, error recovery | Faster correction |
| 17 | Submit explains what is missing, instead of staying greyed out; total updates when the payment mode changes | Disabled Submit with no reason | Feedback | Users know what to do next |
| 18 | Same button pattern on every step: "Back" on the left, "Next: [next step]" on the right | Plain Prev / Next | Consistency, visibility | Users know what the button does |

---

## E. Research evaluation readiness

- **Same task on both interfaces.** Same 4 steps, same fields, same required information. Nothing is removed and no shortcuts are added. Payment Type is not pre-selected, and FPX is the default mode, as in the original.
- **Self-payment task:** "Myself" (the default) → payer details → steps 3–4.
- **Third-party task:** "Someone else (third party)" → payer details + third-party details (the same fields as the original).
- **Task completion time:** start when the participant opens the home page; stop when they press Submit. Use the same stop point on the original site (pressing Submit before the FPX page).
- **Number of errors:** each wrong category, wrong page, or validation message shown can be counted. The messages make errors easy to observe on the recording sheet.
- **Task success:** the participant reaches the complete page with the correct category, amount and payer/third-party details (shown on that page for checking).
- **Questionnaire:** unchanged.
- **Points to note when interpreting results:** the prototype runs offline (no network delay), and it catches IC errors that the original does not. Both are intended differences, but they should be mentioned in the report.
- Use the same fictional task data on both interfaces. Test the fictional IC numbers in the prototype before the session, so a valid-looking test IC is not rejected.

---

## Items to verify on the live ePay UUM before the experiment

All of these are marked **[ASSUMED]** in `js/data.js`:

1. Payment Type and Payment For options for the 12 categories other than WAKAF.
2. The full Payer Type list and the exact labels for staff and alumni (only UUM STUDENT and PUBLIC were seen).
3. Whether Staff/Matric No. is required, and whether it also appears for third-party types.
4. Which categories show the Tax Relief pop-up (WAKAF seen; DONATION/SPONSORSHIP assumed), and which address fields count as "Address".
5. Service charge for debit/credit card (set to RM0.00).
6. Payment Description length limit (set to 100) and any minimum or maximum amount (only "more than RM0.00" is checked).
7. Live links for: the Bank Islam guide, the Maybank2u/CIMB Clicks guide, the Privacy Policy, the Contact List, Student FIMS, New Student FPX/Card, the bank bill-payment pages, Alumni Debt Settlement and Requery.
8. Category descriptions (draft wording — confirm with the Bursary).
9. The MyKad place-of-birth codes used by the IC check (`invalidPlaceCodes`).

Privacy: no UUM logo or real personal data is used. Examples are fictional, and data stays in the browser tab only.


---

## Version 2 — changes after lecturer feedback

### 1. Check Payment Status (payment history)
- `check-status.html` asks for the **email address** and **IC/Passport No.** used for the payment (same MyKad/passport checks as the payment form). "Use sample details" fills a fictional demo identity.
- `payment-history.html` shows totals (total paid, successful, pending, unsuccessful), a filter and search, and one row per payment. **Details** opens the references, amounts and a status timeline (submitted → bank clearance → received by UUM).
- A payment submitted in the prototype appears at the top as **Pending** (tagged "This session"); the complete page has a **Check payment status** button that pre-fills the look-up.
- No database: the other records are fictional samples in `js/data.js` (`demoPayments`). The email and ID are masked on screen (d\*\*\*r@example.com, \*\*\*\*\*2345).
- `receipt.html` opens only for successful payments and is labelled as a sample, not an official UUM receipt.
- HFE: recognition over recall (status words + colour + icon), visibility of system status (timeline), user control (Sign out, Back to history), error prevention (same input checks as the form).

### 2. Colour system (blue + supporting colours)
| Role | Colour | Used for |
|---|---|---|
| Base (≈60%) | White / light grey `#F4F6FA`, navy `#0B2350` | Page background, header, footer, hero |
| Interactive (≈30%) | Blue `#2459C4` | Buttons, links, selected items, current step |
| Accent (≈10%) | Gold `#F2B705` | Header rule, brand mark, "you are here" ring, key highlights |
| Information | Teal `#0F6E66` on `#E4F5F2` | Notes and help boxes (not clickable, so not blue) |
| Status | Green / amber / red | Done & successful · pending & notices · errors & unsuccessful |
| Wayfinding | Rose, violet, orange, teal tiles | The 4 category groups and the 4 home-page paths |

Colour is never the only cue: every coloured item also has a text label or icon. Text colours meet WCAG AA contrast.

### 3. Floating progress bar
- On Steps 1–4 the stepper is `position: sticky`, so it stays at the top of the screen while scrolling and gains a shadow when it "floats".
- The page reserves space under it (`scroll-padding-top`), so an error message or field you jump to is never hidden behind the bar. The payment summary panel sits just below it.

### 4. Small changes (round 2)
- **No dollar sign:** the receipt/money icon now shows plain receipt lines, since Malaysia uses RM. Amounts always show "RM".
- **Country is a type-ahead box:** type a few letters (e.g. "mal") and choose from a short filtered list. It works with the mouse or the arrow keys + Enter, accepts short forms (UK, USA, UAE), and flags anything not in the list. This answers the proposal's problem with the 240-item Country drop-down. Countries outside Malaysia set State to "Others" automatically.
- **Coloured confirmation cards:** Payment information (blue), Payer information (teal), Third party (violet), Address (orange). Each card has its own icon and an Edit button, so the sections are easy to tell apart and to jump back to.
- **Richer payment summary:** grouped into Payment, Payer and Paying for, with a role badge (UUM Student, UUM Staff, Alumni or Public), the name and the receipt email. The Matric/Staff No. is not shown in the summary. On Step 4 it also shows the service charge and total for the chosen payment mode.
