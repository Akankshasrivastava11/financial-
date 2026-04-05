# Finance Dashboard

A modern, interactive financial dashboard built with React, TypeScript, and Tailwind CSS. Track your transactions, visualize spending patterns, and gain insights into your financial health.

## 🎯 Features

### 1. **Dashboard Overview**
- Summary cards showing Total Balance, Income, and Expenses
- Color-coded cards with visual indicators
- Real-time calculations based on transaction data

### 2. **Time-Based Visualizations**
- **Balance Trend Chart**: Line chart showing income, expenses, and balance over time
- **Income vs Expenses Chart**: Bar chart comparing monthly income and expenses
- Both charts are interactive with hover tooltips and legend controls

### 3. **Categorical Visualizations**
- **Spending Breakdown**: Pie chart showing expense distribution across categories
- **Income Sources**: Pie chart showing income distribution by source
- Legend with category details and amounts

### 4. **Transactions Section**
- Comprehensive transaction list with details:
  - Date
  - Description
  - Category
  - Type (Income/Expense)
  - Amount
- **Advanced Filtering**:
  - Search by description or category
  - Filter by transaction type (Income/Expense/All)
  - Filter by spending category
  - Sort by date (newest first) or amount (highest first)
- **Transaction Management** (Admin only):
  - Add new transactions with form validation
  - Delete transactions (action column)

### 5. **Financial Insights**
Six key insight cards showing:
- **Highest Spending Category**: Top expense category with total amount
- **Expense Ratio**: Percentage of income spent on expenses
- **Monthly Trend**: Whether finances are improving, declining, or stable
- **Average Expense**: Average transaction amount
- **Spending Diversification**: How spread out expenses are across categories
- **Savings Status**: Total surplus or deficit with actionable message

### 6. **Role-Based Access Control**
- **Viewer Role**: Read-only access to all data
  - Can view all charts, transactions, and insights
  - Cannot modify data
  
- **Admin Role**: Full access with editing capabilities
  - Can view all data
  - Can add new transactions
  - Can delete transactions
  - Can see transaction management UI

- Role switching via button in header for demo purposes

### 7. **Responsive Design**
- Mobile-first approach
- Adapts to tablet and desktop screens
- Grid layouts that reflow based on viewport size
- Touch-friendly button sizes on mobile

### 8. **State Management**
- **Context API** for global state management
- Centralized transaction store
- Filter state management
- Role switching with UI updates

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Build Tool**: Vite
- **State Management**: React Context API

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn

### Steps

1. **Clone/Download the project**
   ```bash
   cd finance-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The dashboard will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/              # React components
│   ├── Header.tsx          # Header with role switcher
│   ├── SummaryCards.tsx    # Summary statistics cards
│   ├── Charts.tsx          # Balance trend and income vs expenses charts
│   ├── SpendingBreakdown.tsx # Pie charts for categories
│   ├── Insights.tsx        # Financial insights cards
│   ├── Transactions.tsx    # Transaction list with filters
│   ├── TransactionForm.tsx # Form for adding transactions
│   └── Footer.tsx          # Footer component
├── context/
│   └── FinanceContext.tsx  # Global state management
├── utils/
│   └── calculations.ts     # Financial calculation utilities
├── App.tsx                 # Main app component
├── main.tsx               # Entry point
└── index.css              # Global styles with Tailwind

public/
└── index.html             # HTML template

Configuration files:
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS config
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies and scripts
```

## 🎮 Usage Guide

### Viewing Data (Viewer Role)
1. Click "Viewer" button to switch to read-only mode
2. Explore all charts and visualizations
3. Use filters to view specific transactions
4. Review financial insights

### Managing Transactions (Admin Role)
1. Click "Admin" button to enable editing
2. Click "+ Add Transaction" button
3. Fill in the transaction form:
   - Select date
   - Enter amount
   - Choose type (Income/Expense)
   - Select or type category
   - Add description
4. Click "Add Transaction" to save
5. Use delete button to remove transactions
6. Changes are reflected in charts and insights immediately

### Filtering Transactions
- **Search**: Type in description to find transactions
- **Type Filter**: Show all, income only, or expense only
- **Category Filter**: Filter by specific spending/income category
- **Sort**: Arrange by date (newest) or amount (highest)

## 💡 Key Features Explained

### Financial Calculations
- **Balance**: Income total minus expenses total
- **Monthly Trend**: Compares latest month balance to previous month
- **Expense Ratio**: (Total Expenses / Total Income) × 100
- **Diversification**: Number of different spending categories

### Data Persistence
Currently uses in-memory state. For production:
- Add `localStorage` integration for persistence
- Connect to backend API for data storage

### Styling Approach
- **Tailwind CSS**: Utility-first CSS framework
- **Custom CSS Classes**: Additional utilities in `index.css`
- **Color Scheme**: 
  - Primary: Blue (#3b82f6)
  - Success/Income: Green (#10b981)
  - Danger/Expense: Red (#ef4444)
  - Neutral: Gray scale

## 🎨 Design Decisions

1. **Two-Role System**: Simple but effective for demonstrating RBAC
2. **Context API**: Lightweight state management without external dependencies
3. **Recharts**: Lightweight charting library with good TypeScript support
4. **Tailwind CSS**: Utility-first approach allows rapid UI development
5. **Card-Based Layout**: Organized information presentation
6. **Empty States**: Graceful handling when no data is available

## 📊 Sample Data

The dashboard comes with 10 sample transactions including:
- Salary and freelance income
- Various expense categories
- Different dates for trend visualization

Feel free to add/delete transactions to test the functionality!

## 🚀 Future Enhancements

- [ ] Dark mode toggle
- [ ] Data export (CSV/JSON)
- [ ] Backend API integration
- [ ] LocalStorage persistence
- [ ] Advanced reporting
- [ ] Budget setting and tracking
- [ ] Receipt attachment
- [ ] Multi-currency support
- [ ] Recurring transactions
- [ ] Budget alerts

## 📝 Notes

- This is a frontend-only implementation for demonstrating UI/UX design
- Transaction data is stored in memory and resets on page refresh
- For production use, integrate with a backend API
- Role switching is for demo purposes; implement proper authentication in production

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

### Code Quality
- TypeScript for type safety
- Component-based architecture
- Separation of concerns (components, context, utilities)
- Reusable utility functions

### Performance Considerations
- Memoized calculations in context
- Efficient filtering and sorting
- Responsive charts with Recharts
- No unnecessary re-renders

---

Built with ❤️ for financial clarity and user experience
