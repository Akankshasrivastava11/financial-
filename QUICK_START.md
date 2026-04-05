# Quick Start Guide

## Getting Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The dashboard will open at `http://localhost:5173`

### 3. Explore the Dashboard

#### Viewer Mode (Default)
- ✅ View all financial data
- ✅ Explore charts and insights
- ✅ Filter and search transactions
- ❌ Cannot add/edit transactions

#### Admin Mode
1. Click the "⚙️ Admin" button in the top header
2. Click "+ Add Transaction" to add new transactions
3. Fill in the form with:
   - Date
   - Amount
   - Type (Income/Expense)
   - Category
   - Description
4. Click "Add Transaction" to save
5. Delete button appears in transaction list

## 🏠 Dashboard Sections

1. **Summary Cards** - Overview of total balance, income, and expenses
2. **Balance Trend** - Line chart showing financial trend over months
3. **Income vs Expenses** - Bar chart comparing monthly income and expenses
4. **Spending Breakdown** - Pie chart of expense categories
5. **Income Sources** - Pie chart of income categories
6. **Insights** - 6 key metrics about your finances
7. **Transactions** - Full transaction list with filters and search

## 🔍 How to Filter Transactions

- **Search**: Type to find by description or category
- **Type**: Filter by Income, Expense, or All
- **Category**: Filter by spending category
- **Sort**: Sort by Date (newest) or Amount (highest)

## 💡 Key Features

✨ **Real-time Updates**: Charts update immediately when you add/remove transactions
📱 **Responsive Design**: Works on mobile, tablet, and desktop
🎯 **Financial Insights**: 6 actionable insights about your spending
🔐 **Role-Based Access**: Different features for Viewer vs Admin

## 📊 Sample Data

The dashboard comes pre-loaded with sample transactions. Feel free to:
- Add more transactions to test the system
- Switch between Viewer and Admin roles
- Experiment with different filters

## 🚀 Build for Production

```bash
npm run build
npm run preview
```

---

Need help? Check the full README.md for detailed documentation!
