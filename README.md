# Nutrily

A calorie, macro, water and weight tracker with barcode scanning, a recipe book and an AI meal planner. It works offline from the data on your device, and an optional account keeps your devices in sync.

**Live demo:** https://nutrily-orcin.vercel.app/ (you can use it without an account)

| Today | Meals | AI plan |
|---|---|---|
| ![Today](docs/screenshots/today.png) | ![Meals](docs/screenshots/meals.png) | ![AI plan](docs/screenshots/plan.png) |

## Features

- **Daily tracking:** calories, protein, carbs and fat against your goals, a water tracker, weight history, and a 60-day strip to step back through past days
- **Calorie targets:** a setup flow works out a daily target from your body stats and aim
- **Barcode scanning:** scan a product with the camera (or type the number) and look it up in Open Food Facts. Foods you scan or type in are saved to "My foods" for quick re-use, and a scan whose calories don't match its macros is flagged
- **Recipe book:** build meals from ingredients, set servings, add method notes, and log a meal in one tap. Editing a recipe never changes entries you already logged
- **Weekly planner and AI planning:** plan meals by day and meal time, or have the AI generate a plan around your diet, allergies and likes. Allergens are filtered out, and results are checked before they are shown
- **Optional accounts:** email sign-in with cloud sync, password recovery, and "delete my account and my data"
- **Safety and privacy:** 18+ tick at sign-up, a wellbeing note with New Zealand's free 1737 helpline, and a privacy policy that is tested against what the code really sends

## Tech stack

React 18 and Vite on the front end; Supabase (PostgreSQL, Auth and Edge Functions) for accounts, sync and the AI planning function; the Anthropic API for meal plans; Open Food Facts and ZXing for barcodes; Vercel for hosting.

## How it is built

- **Local-first.** Everything is saved in the browser first, so the app works with no account and no connection. Signing in adds a cloud copy.
- **Sync with merging.** Data is split into pieces (one per day, settings, the recipe book, My foods). A three-way merge compares each piece with what it looked like at the last sync, so an edit on one device and a deletion on another both survive. Saves are version-checked, so two devices can't overwrite each other.
- **Row-level security.** Every row belongs to one user and only they can read or change it. The browser only holds the publishable key.
- **AI planning behind a function.** The Anthropic key lives in a Supabase Edge Function, never in the browser. The function checks the request, limits each person to 10 plans a day, and asks for the reply in a fixed shape.

## Run locally

Needs Node 18+.

```bash
git clone https://github.com/Melall462/calorie-tracker.git
cd calorie-tracker
npm install
npm run dev
```

The app runs with no setup. To try accounts, sync and AI planning, create a Supabase project and follow [`docs/DETAILS.md`](docs/DETAILS.md).

## Tests

```bash
npm test
```

Twelve suites cover the sync engine, password recovery, account deletion, My foods, the recipe helpers, the safety screen, the meal planner and the AI planning function, including malformed or hostile data and allergens that must never reach a plan.

## More detail

[`docs/DETAILS.md`](docs/DETAILS.md) has the full setup, the data format, the sync design, the security notes and the known limits.

## Licence

All rights reserved. The code is public so it can be read and evaluated, but it may not be copied or reused without permission. See `LICENSE`.

---

Built by [Mehar Lall](https://github.com/Melall462), a self-taught developer in Auckland, NZ.