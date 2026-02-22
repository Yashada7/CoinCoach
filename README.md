This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# CoinCoach

## Project Overview
CoinCoach is a financial coaching and expense tracking application designed to help users manage their money efficiently.  
The app allows users to track expenses, monitor savings goals, and build healthy financial habits through an interactive dashboard and personalized insights.
This project focuses on using gamified approach to inculcate financial literacy among peers

---

## PI1 MVP Flow

### User Journey Overview
The PI1 MVP provides a complete financial literacy learning experience with gamified progress tracking and interactive modules.

### Core User Flows

#### 1. **Onboarding & Authentication**
```
Landing Page → Sign Up/Login → Dashboard
```
- New users create account with email/password
- Existing users login to access their progress
- Secure session management with Firebase Auth

#### 2. **Learning Modules**
```
Dashboard → Select Module → Complete Sections → Mark Complete → Progress Tracking
```
**Available Modules:**
- **Budgeting Basics** - Learn 50/30/20 rule, expense tracking
- **Savings** - Goal setting, emergency funds, investment basics
- **Credit & Debt** - Understanding credit scores, debt management
- **Investments** - Stock market basics, risk assessment
- **Taxes** - Tax planning, deductions, filing basics
- **Financial Independence** - Long-term planning, retirement

**Module Features:**
- Interactive content with expandable sections
- Progress tracking (0-100% completion)
- Mark sections as complete
- Reset progress functionality
- Visual progress indicators

#### 3. **Dashboard & Progress**
```
View Progress → Continue Learning → Achievement Tracking
```
- Overview of completed modules
- Current progress across all courses
- Streak tracking for consistent learning
- Personalized recommendations

#### 4. **Games & Interactive Learning**
```
Module → Game Selection → Play → Results & Feedback
```
- Crossword puzzles for financial terms
- Drag-and-drop exercises
- Fraud detection games
- Loan calculation challenges

### Technical Architecture
- **Frontend**: Next.js 15 with React 18
- **Styling**: Tailwind CSS with shadcn/ui components
- **Authentication**: Firebase Auth
- **Database**: Firestore for user data, MongoDB for transactions
- **State Management**: React hooks with context
- **Testing**: Cypress for E2E testing

---

## Testing with Cypress

### Available Commands

```bash
# Open Cypress Test Runner (Interactive)
npm run cypress:open

# Run all tests headlessly
npm run cypress:run

# Run specific test file
npm run cypress:run -- --spec "cypress/e2e/mark_module_complete.cy.js"
```

### Test Structure
```
cypress/
├── e2e/
│   └── mark_module_complete.cy.js  # Budgeting module completion tests
├── fixtures/
│   └── example.json
└── support/
    ├── commands.js
    └── e2e.js
```

### Running Tests
1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **In a new terminal, run Cypress:**
   ```bash
   npm run cypress:open
   ```

3. **Select test file or run all tests**

### Current Test Coverage
- **Module Completion**: Tests for marking budgeting sections as complete
- **Progress Tracking**: Verifies progress updates and UI changes
- **Data Attributes**: Uses `data-cy` attributes for reliable element selection

---

## Features

- **User Authentication**
  - Sign up, login, and secure session management
- **Expense Tracking**
  - Add daily expenses with categories
  - View expense history and summaries
- **Savings Goals**
  - Set personal savings targets
  - Track progress and receive reminders
- **Dashboard**
  - Overview of expenses, savings, and analytics
- **Notifications & Insights**
  - Streaks for consistent tracking
  - Recommendations to improve financial habits

