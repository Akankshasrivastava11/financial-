import { Transaction } from '../context/FinanceContext';

export const calculateTotalBalance = (transactions: Transaction[]): number => {
  return transactions.reduce((sum, t) => {
    return t.type === 'income' ? sum + t.amount : sum - t.amount;
  }, 0);
};

export const calculateTotalIncome = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateTotalExpenses = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getSpendingByCategory = (transactions: Transaction[]): Record<string, number> => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => ({
      ...acc,
      [t.category]: (acc[t.category] || 0) + t.amount,
    }), {} as Record<string, number>);
};

export const getIncomeByCategory = (transactions: Transaction[]): Record<string, number> => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => ({
      ...acc,
      [t.category]: (acc[t.category] || 0) + t.amount,
    }), {} as Record<string, number>);
};

export const getMonthlyData = (transactions: Transaction[]): Record<string, { income: number; expense: number }> => {
  const monthlyData: Record<string, { income: number; expense: number }> = {};

  transactions.forEach(t => {
    const date = new Date(t.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { income: 0, expense: 0 };
    }

    if (t.type === 'income') {
      monthlyData[monthKey].income += t.amount;
    } else {
      monthlyData[monthKey].expense += t.amount;
    }
  });

  return monthlyData;
};

export const getHighestSpendingCategory = (transactions: Transaction[]): { category: string; amount: number } | null => {
  const spending = getSpendingByCategory(transactions);
  if (Object.keys(spending).length === 0) return null;

  let highest: { category: string; amount: number } | null = null;
  for (const [category, amount] of Object.entries(spending)) {
    if (highest === null || amount > highest.amount) {
      highest = { category, amount };
    }
  }
  return highest;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

export const getAllCategories = (transactions: Transaction[]): string[] => {
  const categories = new Set(transactions.map(t => t.category));
  return Array.from(categories).sort();
};
