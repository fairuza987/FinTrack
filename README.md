# FinTrack – Personal Finance Tracker

A personal finance tracking mobile application built with **React Native, Expo, and TypeScript**. FinTrack helps users manage their income and expenses, monitor their spending habits, and keep track of their budgets.

## Features

- **Dashboard** – View total balance, income, and expenses.
- **Transaction Management** – Add and delete income and expense transactions.
- **Transaction Search** – Search transactions by description or category.
- **Transaction Filters** – Filter transactions by type and category.
- **Statistics** – View financial summaries and spending insights.
- **Budget Tracking** – Monitor your budget.
- **Local Database** – Store transactions using SQLite.
- **Bottom Tab Navigation** – Easily navigate between the main screens.

## Tech Stack

- React Native
- Expo
- TypeScript
- Expo Router
- SQLite
- React Navigation

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go app on your mobile device

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/fairuza987/FinTrack.git
   ```

2. Navigate into the project folder:

   ```bash
   cd FinTrack
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npx expo start
   ```

5. Scan the QR code using Expo Go to run the application on your phone.

## Project Structure

```text
FinTrack/
├── src/
│   ├── app/
│   │   ├── tabs/
│   │   ├── add-transaction.tsx
│   │   ├── budget.tsx
│   │   └── statistics.tsx
│   └── context/
│       └── TransactionsContext.tsx
├── app.json
├── package.json
└── README.md
```

## Future Improvements

- Monthly budget notifications
- Expense charts and visual reports
- Export financial reports
- Improved user interface and experience

## Author

GitHub: [@fairuza987](https://github.com/fairuza987)

---

*FinTrack is a personal portfolio project developed to practise mobile application development using React Native and Expo.*
