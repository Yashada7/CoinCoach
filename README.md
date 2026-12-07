# CoinCoach

CoinCoach is a financial literacy web app that teaches budgeting, saving, investing, credit and debt, and taxes through short courses, interactive games, and a personal budget planner. Courses are split into an under-18 track and an 18+ track, and access is checked against the age on the user's profile.

Built by a team of three (see [Team](#team)) with Next.js, MongoDB, and Firebase.

<!-- Add a live demo link and 2-3 screenshots here once the deployed site is confirmed working. -->

## Features

- **Age-based course tracks.** Under-18: Money Basics, Financial Concepts, Banking Essentials, Financial Planning. 18+: Budgeting Basics, Saving Strategies, Investment Fundamentals, Credit & Debt Management, Financial Independence, Taxation.
- **Games.** Crossword, drag-and-drop, Fraud or Fact, Loan Logic, Spot the Scam, Time for Payback, plus tax and grocery games inside the course modules.
- **Budget planner.** Income, expenses, goals, and achievements stored per user.
- **Dashboard, savings, and profile pages.** Course progress and user details.
- **Authentication.** Firebase Auth for sign up and login.
- **Chatbot page.** A chat UI (see [Known limitations](#known-limitations)).

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | Next.js (App Router), React, Tailwind CSS, Material UI, Radix UI / shadcn, Framer Motion |
| Charts | Chart.js, Recharts |
| Auth and data | Firebase Auth, Firestore, MongoDB |
| Hosting | Vercel (`vercel.json`) |

## Getting started

Requirements: Node.js 22.7 or newer, and a MongoDB instance (local or Atlas).

```bash
git clone https://github.com/Yashada7/CoinCoach.git
cd CoinCoach
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The Firebase client config in `src/app/firebase/` points to the team's Firebase project. If you fork this project, replace it with your own project's config.

### Environment variables

See [`.env.example`](.env.example) for the full list. At minimum you need `MONGODB_URI` (defaults to a local MongoDB) and Firebase credentials for the server routes.

## Tests

```bash
npm test
```

Tests use Node's built-in test runner, so they need no extra dependencies. Current coverage is the age-verification logic (`src/app/api/middleware/ageVerification.js`). Broader coverage of the API routes and components is still to do.

## Project structure

```
src/
  app/
    api/          Route handlers (budget, progress, user, signup, gmail OAuth)
    components/   UI: courses, games, dashboard, budget planner, auth
    <route>/      One folder per page (dashboard, savings, games/*, ...)
  lib/            MongoDB and Firebase Admin helpers
docs/             Design notes, including the email payment detection plan
tests/            Node test runner tests
```

## Team

- **Yashada Tembe**: front-end learning modules and games. Budgeting, taxation (modules and games), investment basics, and credit and debt modules (including the crossword); the Time for Payback game; and the savings, profile, courses, and home pages.
- **Harshal Pinge**
- **Bhavana Pillai**

## Known limitations

- The chatbot page sends requests to `http://127.0.0.1:8000/ask`. That service is not part of this repository, so the chatbot only works if you run a compatible backend locally.
- Gmail integration currently covers the Google sign-in flow only. Automatic expense detection from email is planned; the design is in [`docs/email-payment-detection-plan.md`](docs/email-payment-detection-plan.md).
- Automated test coverage is limited to the age-verification logic.
