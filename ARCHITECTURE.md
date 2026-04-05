# Architecture & Design Documentation

## Overview

The Finance Dashboard is built with a component-driven architecture using React and TypeScript. The design prioritizes modularity, maintainability, and scalability while keeping the codebase clean and understandable.

## Architecture Pattern

### Component Structure

```
App (Root)
├── Header (Role switcher, navigation)
├── Main Content
│   ├── SummaryCards (3 cards: Balance, Income, Expenses)
│   ├── Charts (Line and bar charts)
│   │   ├── BalanceTrendChart
│   │   └── IncomeExpenseChart
│   ├── Breakdowns (Pie charts)
│   │   ├── SpendingBreakdown
│   │   └── IncomeBreakdown
│   ├── Insights (6 insight cards)
│   ├── Transactions (List + Filters)
│   │   ├── TransactionForm (Admin only)
│   │   └── Transaction List
│   └── Footer
└── FinanceProvider (Context)
```

## State Management Strategy

### Using React Context API

**Why Context API?**
- ✅ No external dependencies needed
- ✅ Simple for medium-sized applications
- ✅ Built-in to React
- ✅ Reduces prop drilling
- ✅ Perfect for this dashboard scope

### FinanceContext Structure

```typescript
FinanceContextType {
  // Data
  transactions: Transaction[]
  filters: FilterState
  role: UserRole
  
  // Methods
  addTransaction()
  updateTransaction()
  deleteTransaction()
  setFilters()
  setRole()
  getFilteredTransactions()
}
```

### Filter State

```typescript
FilterState {
  type: 'all' | 'income' | 'expense'
  category: string | 'all'
  searchTerm: string
  sortBy: 'date' | 'amount'
}
```

## Component Responsibilities

### Presentational Components
- **Header**: Displays title, role switcher
- **SummaryCards**: Shows 3 summary statistics
- **Charts**: Render Recharts visualizations
- **SpendingBreakdown**: Pie chart for expenses
- **IncomeBreakdown**: Pie chart for income
- **Insights**: Display calculated insights
- **Footer**: Footer with links and information

### Smart Components
- **App**: Orchestrates layout with FinanceProvider
- **Transactions**: Complex interactive component with filtering
  - Manages filter UI
  - Displays transaction list
  - Includes TransactionForm for admin

### Utility Functions
- **calculations.ts**: All financial calculations
  - Total balance/income/expenses
  - Monthly data aggregation
  - Category-wise breakdown
  - Currency formatting
  - Date formatting

## Data Flow

### Adding a Transaction
```
TransactionForm
    ↓
useFinance() → addTransaction()
    ↓
FinanceContext updates transactions[]
    ↓
All components re-render with new data
    ↓
Charts, Insights, Summary cards update
```

### Filtering Transactions
```
User changes filter
    ↓
setFilters() updates context
    ↓
getFilteredTransactions() applies filters
    ↓
Component re-renders filtered list
```

### Switching Roles
```
Header role button clicked
    ↓
setRole() updates context
    ↓
Components conditionally render admin features
```

## Key Design Decisions

### 1. **Role-Based Access (Simple Implementation)**
```typescript
role === 'admin' && <AdminFeatures />
```
- Easy to understand and test
- Demo-friendly (toggle with button)
- Can be extended for real authentication

### 2. **Calculated Insights Over Raw Data**
- Derive insights from transactions
- Single source of truth
- Prevents data duplication

### 3. **Utility Functions for Calculations**
- Separated from components
- Testable and reusable
- Clear naming convention

### 4. **Responsive Grid Layouts**
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```
- Mobile-first approach
- Tailwind breakpoints
- Automatic reflow

### 5. **Recharts for Visualizations**
- Lightweight and performant
- Built-in interactivity
- Good TypeScript support
- Responsive by default

## Scalability Considerations

### If Application Grows...

#### 1. **Add Backend Integration**
```typescript
// Currently: In-memory state
// Future: API calls
const addTransaction = async (data) => {
  const response = await fetch('/api/transactions', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  });
  // Update state with response
}
```

#### 2. **Implement Proper Authentication**
```typescript
// Replace simple role toggle with JWT/Auth0
const { user, login, logout } = useAuth();
const role = user?.role || 'viewer';
```

#### 3. **Add Persistence**
```typescript
// Add localStorage
useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}, [transactions]);
```

#### 4. **Consider State Management Library**
- Zustand (lightweight)
- Redux (complex state)
- TanStack Query (server state)

#### 5. **Split Components**
```
components/
├── transactions/
│   ├── TransactionList.tsx
│   ├── TransactionForm.tsx
│   ├── TransactionFilters.tsx
│   └── TransactionRow.tsx
├── charts/
│   ├── BalanceTrendChart.tsx
│   └── IncomeExpenseChart.tsx
├── insights/
│   ├── InsightCard.tsx
│   └── Insights.tsx
└── common/
    ├── Header.tsx
    ├── Footer.tsx
    └── SummaryCards.tsx
```

## Performance Optimizations

### Current Optimizations
1. **React.FC typing** - Type safety without performance cost
2. **Calculated fields** - Derived from source data
3. **Efficient filtering** - Single pass through array
4. **Recharts responsive** - Responsive containers handle sizing

### Future Optimizations
1. **Memoization**
```typescript
const MemoizedChart = React.memo(BalanceTrendChart);
```

2. **Code splitting**
```typescript
const Transactions = React.lazy(() => import('./Transactions'));
```

3. **Virtualization** (for large lists)
```typescript
import { FixedSizeList } from 'react-window';
```

4. **Date range limiting**
- Show last 12 months
- Load more on scroll

## Testing Strategy

### Components to Test
1. **Context behavior**: Add, update, delete transactions
2. **Filters**: Verify filtering logic
3. **Calculations**: Ensure correct totals
4. **UI behavior**: Role switching, form submission

### Example Test (Jest + React Testing Library)
```typescript
describe('FinanceContext', () => {
  it('should add a transaction', () => {
    const { result } = renderHook(() => useFinance(), {
      wrapper: FinanceProvider,
    });
    
    act(() => {
      result.current.addTransaction({
        date: '2024-04-10',
        amount: 100,
        category: 'Test',
        type: 'expense',
        description: 'Test',
      });
    });
    
    expect(result.current.transactions).toHaveLength(11);
  });
});
```

## Styling Philosophy

### Tailwind CSS Benefits
- ✅ Utility-first approach
- ✅ Consistent spacing/colors
- ✅ Responsive design built-in
- ✅ Small production bundle
- ✅ Easy to customize

### Color System
```
Primary: Blue (#3b82f6)
Success: Green (#10b981)
Danger: Red (#ef4444)
Warning: Amber (#f59e0b)
Info: Cyan (#06b6d4)
Neutral: Gray scales
```

### Responsive Breakpoints
```
Mobile: <768px
Tablet: 768px - 1024px
Desktop: >1024px
```

## Accessibility Considerations

### Current Implementation
- ✅ Semantic HTML
- ✅ ARIA labels on buttons
- ✅ Color contrast meets WCAG AA
- ✅ Keyboard navigation support
- ✅ Loading states

### Future Enhancements
- Add ARIA live regions for updates
- Keyboard shortcuts documentation
- Screen reader testing
- Focus management improvements

---

This architecture allows for:
- **Rapid development**: Pre-configured styles and structure
- **Easy testing**: Separated concerns
- **Scalability**: Clear patterns for growth
- **Maintainability**: Consistent conventions
- **User experience**: Responsive, interactive interface
