# FinEase — AsyncStorage Edition

This is the AsyncStorage-converted version of FinEase. The original MongoDB + Express backend has been fully removed. All data is now stored locally on the device using `@react-native-async-storage/async-storage`.

## What Changed

| Before | After |
|---|---|
| MongoDB Atlas + Mongoose | `@react-native-async-storage/async-storage` |
| Express REST API (`/api/transactions`, etc.) | Local service layer (`services/storage.ts`) |
| `fetch('http://192.168.x.x:5000/api/...')` calls in every screen | Direct calls to `TransactionStorage`, `BudgetStorage`, `GoalStorage` |
| `backend/` folder (models, controllers, routes, config) | Deleted — not needed |
| `axios` dependency | Removed |

## Setup

```bash
# Install dependencies
npm install

# Start the app
npx expo start
```

No `.env` file, no MongoDB URI, no running a backend server — it all just works.

## Architecture

```
services/
  storage.ts        ← All AsyncStorage CRUD logic for Transactions, Budgets, Goals

app/(tabs)/
  transactions.tsx  ← Uses TransactionStorage (was: fetch to :5000/api/transactions)
  budgets.tsx       ← Uses BudgetStorage     (was: fetch to :5000/api/budgets)
  goals.tsx         ← Uses GoalStorage       (was: fetch to :5000/api/goals)
```

### Storage Keys

Data is persisted under these AsyncStorage keys:
- `finease_transactions`
- `finease_budgets`
- `finease_goals`

### ID Generation

MongoDB's `_id` (ObjectId) is replaced with a `timestamp + random string` ID so all existing `keyExtractor={(item) => item._id}` references work unchanged.

## API Reference (`services/storage.ts`)

```ts
// Transactions
TransactionStorage.getAll()                          → Transaction[]
TransactionStorage.add(description, amount)          → Transaction
TransactionStorage.update(id, { description, amount, date }) → Transaction | null
TransactionStorage.delete(id)                        → boolean
TransactionStorage.getIncome()                       → Transaction[]
TransactionStorage.getExpenses()                     → Transaction[]

// Budgets
BudgetStorage.getAll()                               → Budget[]
BudgetStorage.add(category, amount)                  → Budget
BudgetStorage.update(id, { category, amount })       → Budget | null
BudgetStorage.delete(id)                             → boolean

// Goals
GoalStorage.getAll()                                 → Goal[]
GoalStorage.add(title, amount)                       → Goal
GoalStorage.update(id, { title, amount })            → Goal | null
GoalStorage.delete(id)                               → boolean
```
