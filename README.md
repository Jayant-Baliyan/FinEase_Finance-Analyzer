# 💰 FinEase — Finance Analyzer

A modern, offline-first financial management application built with React Native and Expo. FinEase helps you track expenses, manage budgets, and achieve your financial goals—all with data stored securely on your device.

## ✨ Features

- 📊 **Transaction Tracking** — Log income and expenses with detailed descriptions
- 💳 **Budget Management** — Create and monitor category-based budgets
- 🎯 **Goal Tracking** — Set and track financial goals with visual progress
- 📈 **Financial Insights** — View charts and analytics for better financial planning
- 🔒 **Complete Privacy** — All data is stored locally on your device using AsyncStorage
- 📱 **Cross-Platform** — Works seamlessly on Android and iOS devices

## 🚀 Quick Start

### Download the APK (Android)

The easiest way to get started is to download the pre-built APK file:

1. Navigate to the [FinEase_Finance-Analyzer.apk](https://github.com/Jayant-Baliyan/FinEase_Finance-Analyzer/raw/main/FinEase_Finance-Analyzer.apk) file in this repository
2. Click the **Download** button (or right-click and select "Save link as...")
3. Transfer the `.apk` file to your Android device
4. Open the file manager on your device and tap the APK file to install
5. Grant the necessary permissions when prompted
6. Launch **Finance-Analyzer** from your app drawer

**Requirements:** Android 5.0 (API 21) or higher

### Build from Source

If you prefer to build the app yourself:

```bash
# Clone the repository
git clone https://github.com/Jayant-Baliyan/FinEase_Finance-Analyzer.git
cd FinEase_Finance-Analyzer

# Install dependencies
npm install

# Start the development server
npx expo start

# For Android
npx expo start --android

# For iOS
npx expo start --ios

# For Web
npx expo start --web
```

## 📋 Tech Stack

- **Frontend:** React Native, TypeScript
- **State Management:** React Hooks
- **Storage:** AsyncStorage (local device storage)
- **UI Components:** React Native, Expo Vector Icons
- **Navigation:** Expo Router
- **Charts:** React Native Chart Kit
- **Build Tool:** Expo, EAS Build

## 🏗️ Architecture

The app follows a clean architecture with local-first data management:

```
src/
├── app/                    # Expo Router app structure
│   └── (tabs)/             # Tabbed interface
│       ├── transactions.tsx
│       ├── budgets.tsx
│       └── goals.tsx
├── components/             # Reusable React components
├── services/
│   └── storage.ts          # AsyncStorage CRUD logic
├── constants/              # App constants & config
└── assets/                 # Images, icons, fonts
```

## 💾 Data Storage

All data is persisted locally on your device using AsyncStorage under these keys:

- `finease_transactions` — Transaction history
- `finease_budgets` — Budget categories and limits
- `finease_goals` — Financial goals and progress

**No backend server required. Your data is yours alone.**

## 🔧 Available Commands

```bash
npm start              # Start development server
npm run android        # Run on Android emulator/device
npm run ios            # Run on iOS simulator/device
npm run web            # Run in web browser
npm run test           # Run test suite
npm run lint           # Run linter
npm run reset-project  # Reset project to default state
```

## 📚 API Reference

### Transaction Storage

```typescript
TransactionStorage.getAll()                          // Get all transactions
TransactionStorage.add(description, amount)          // Add new transaction
TransactionStorage.update(id, data)                  // Update transaction
TransactionStorage.delete(id)                        // Delete transaction
TransactionStorage.getIncome()                       // Get income only
TransactionStorage.getExpenses()                     // Get expenses only
```

### Budget Storage

```typescript
BudgetStorage.getAll()                               // Get all budgets
BudgetStorage.add(category, amount)                  // Add new budget
BudgetStorage.update(id, data)                       // Update budget
BudgetStorage.delete(id)                             // Delete budget
```

### Goal Storage

```typescript
GoalStorage.getAll()                                 // Get all goals
GoalStorage.add(title, amount)                       // Add new goal
GoalStorage.update(id, data)                         // Update goal
GoalStorage.delete(id)                               // Delete goal
```


## 📄 License

This project is provided as-is for educational and personal use.

## 👨‍💻 Author

**Jayant Baliyan**
- GitHub: [@Jayant-Baliyan](https://github.com/Jayant-Baliyan)


---

**Made with ❤️ by Jayant Baliyan**
