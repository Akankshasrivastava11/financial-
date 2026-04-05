import React, { createContext, useContext, useState, ReactNode } from 'react';

export type TransactionType = 'income' | 'expense';
export type UserRole = 'viewer' | 'admin';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface FilterState {
  type: TransactionType | 'all';
  category: string | 'all';
  searchTerm: string;
  sortBy: 'date' | 'amount';
}

interface FinanceContextType {
  transactions: Transaction[];
  filters: FilterState;
  role: UserRole;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: FilterState) => void;
  setRole: (role: UserRole) => void;
  getFilteredTransactions: () => Transaction[];
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([
    // Sample data
    { id: '1', date: '2024-04-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
    { id: '2', date: '2024-04-02', amount: 120, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
    { id: '3', date: '2024-04-03', amount: 50, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
    { id: '4', date: '2024-04-04', amount: 200, category: 'Utilities', type: 'expense', description: 'Electric bill' },
    { id: '5', date: '2024-04-05', amount: 1500, category: 'Freelance', type: 'income', description: 'Project payment' },
    { id: '6', date: '2024-04-06', amount: 45, category: 'Food & Dining', type: 'expense', description: 'Restaurant' },
    { id: '7', date: '2024-04-07', amount: 80, category: 'Transportation', type: 'expense', description: 'Gas' },
    { id: '8', date: '2024-04-08', amount: 300, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
    { id: '9', date: '2024-04-09', amount: 150, category: 'Groceries', type: 'expense', description: 'Costco' },
    { id: '10', date: '2024-04-10', amount: 3000, category: 'Bonus', type: 'income', description: 'Performance bonus' },
  ]);

  const [filters, setFilters] = useState<FilterState>({
    type: 'all',
    category: 'all',
    searchTerm: '',
    sortBy: 'date',
  });

  const [role, setRole] = useState<UserRole>('viewer');

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    if (role !== 'admin') return;
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id: string, transaction: Omit<Transaction, 'id'>) => {
    if (role !== 'admin') return;
    setTransactions(transactions.map(t => t.id === id ? { ...transaction, id } : t));
  };

  const deleteTransaction = (id: string) => {
    if (role !== 'admin') return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const getFilteredTransactions = () => {
    let filtered = transactions;

    if (filters.type !== 'all') {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(term) ||
        t.category.toLowerCase().includes(term)
      );
    }

    if (filters.sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      filtered.sort((a, b) => b.amount - a.amount);
    }

    return filtered;
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        filters,
        role,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setFilters,
        setRole,
        getFilteredTransactions,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
