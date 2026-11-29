# Budventure

An English, responsive MVP for Erasmus and exchange students coming to Türkiye. It turns a euro grant into a lira budget, sets aside Türkiye-specific arrival costs and shows a safe daily allowance. A budgeting tool, not financial advice.

## Run and test

Serve `dist/` with any static server, for example:

```sh
python3 -m http.server 8080 --directory dist
node --test tests/student-journey.test.cjs
```

No package installation, API keys or paid services required.

## Student journey

1. Create a personal profile with name, Turkish host city (İstanbul, Ankara, İzmir, Eskişehir, Antalya), start date, duration, housing (dorm, room in a shared flat, private studio), lifestyle and total funding in euros. Check the money assumptions (EUR→TRY rate, monthly lira price rise, monthly lira weakening) and tick which arrival items apply. An underfunded plan is flagged immediately and can only be saved as a clearly labelled draft.
2. See monthly costs in lira, funding gap in euros, unspent funding (with its lira value), reserved arrival items and a safe daily flexible allowance in lira. Add everyday expenses in lira by category, and mark arrival items as paid.
3. Request food, coffee or an activity; local rule-based guidance takes the current allowance into account.
4. Filter fictional listings by category and price. A zero allowance offers free activities instead of pretending paid options fit.
5. Record a visit, rating, actual price, date and optional receipt. Saving creates exactly one linked expense and returns to My profile.
6. My profile holds past experiences, locally saved receipt photos, spending history and an updated forecast. Reloading preserves the profile on this browser.

## Budget and prediction model

`dist/model.js` contains pure calculations, separately tested from UI scenario handlers.

- **Currencies:** funding (grant + savings) is in EUR; costs and expenses are in TRY. Each expense stores the EUR→TRY rate that applied when it was logged, so changing the rate later only affects the future.
- **Monthly assumptions:** city costs are at November 2026 prices. Lira prices rise by the inflation assumption (default 2.2%/month, from TÜİK's 29.77% annual CPI) and the euro buys more lira by the currency assumption (default 1.0%/month, an estimate). The plan is computed month by month in euros. Defaults, sources and dates are shown in the app and in `dist/assets/SOURCES.md`; no live rate API is used.
- **City table:** five cities × dorm / shared room / private studio, food, transport, phone, activities and personal costs, × lifestyle factors, plus a 10% emergency reserve.
- **Arrival & paperwork reserve:** residence permit card (₺964; students are exempt from the permit fee), GSS health insurance (₺1,321.20/month), IMEI registration for a phone from abroad (₺54,258, with a warning for the ~120-day limit), local SIM and a transit card. Items are included automatically by stay length (permit > 90 days, IMEI > 120 days) and can be ticked on or off. 2026 tariffs are raised by twelve months of inflation for trips starting in 2027. Marking an item as paid creates one expense and releases its reserve.
- Real calendar start/end dates determine remaining days; month-end dates are clamped.
- Safe allowance = max(0, unspent funding − unpaid housing/transport/phone reserves − emergency reserve − unpaid arrival items), spread over the remaining days in today's lira (accounting for the monthly assumptions).
- Paying housing, transport or phone releases its matching reserve so those payments are not counted twice.
- Before there is sufficient history, projected total uses the selected lifestyle's flexible spending estimate.
- Once there are entries on at least 3 completed days, projection uses flexible spending per calendar day over the latest 14 completed days (or elapsed days when fewer). Zero-spending days are included; this requires complete expense logging.
- Today's logged flexible spending is included once. A used-up budget produces zero suggested allowance.
- Actual spending may exceed the budget; it is recorded honestly rather than rejected.
- Receipts and reviews are saved together; duplicate submission does not create another expense.

## Data and scope

All businesses, prices and ratings are fictional fixtures. City costs come from the dated sources in `dist/assets/SOURCES.md`; figures without a reliable source are marked as estimates there. Funding is in EUR, spending in TRY. Flights, visas and deposits are excluded.

Profiles, reviews, expenses and resized receipt photos use localStorage only. There is no server account, server upload, community sharing, real booking/payment, cloud sync, LLM or live currency provider. Receipt storage failure preserves the form and rolls back the linked records. Clear browser data to remove the local profile. Only one trip is supported; destination/dates are locked once spending exists to preserve ledger consistency. Older profiles (v1/v2, planned for European cities in EUR) migrate to v3: funding stays in euros, earlier expenses and reviews are converted to lira at the default rate with that rate stored (so their euro value is unchanged, and the original euro amount is kept), and a non-Turkish city moves to İstanbul with a one-time option to pick the real host city even if spending exists. Original user-authored reviews are preserved.

## Validation

See `tests/student-journey.test.cjs` and `TESTING.md`. Run `node --test tests/student-journey.test.cjs` (26 tests: currency conversion, assumptions, one-off items, city selection, migration and the earlier journey). The plan and budget pages were checked in a browser at desktop width and at 375 px mobile width in November 2026.

## Deployment

Static Sites configuration is in `.openai/hosting.json`. The dedicated source repository is https://github.com/Talhaguler1/Budventure.

## Compact walkthrough layout

The desktop layout places trip fields, lifestyle choices and the destination summary beside each other at widths of 1200px and above. A six-part journey rail keeps the walkthrough visible. Monthly allocation is drawn directly from the budget model; secondary explanations and the expense form expand on request. Mobile uses readable stacked panels and touch-sized controls rather than shrinking the desktop layout.

The city illustration is an original decorative neighbourhood drawing, not a geographic map. Restaurant, coffee and park photos are illustrative Unsplash images (source URLs recorded in `dist/assets/SOURCES.md`), not photos of the fictional listed businesses.

## Brand identity

![Budventure](dist/assets/budventure-logo.png)

The owner-supplied Budventure identity replaces the temporary text mark in the desktop sidebar and mobile header. `dist/brand.css` controls logo sizing and small sunshine-yellow accents while retaining the purple/green interface. The same image is linked as the browser icon.
