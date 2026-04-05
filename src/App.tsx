import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { BalanceTrendChart, IncomeExpenseChart } from './components/Charts';
import { SpendingBreakdown, IncomeBreakdown } from './components/SpendingBreakdown';
import { Insights } from './components/Insights';
import { Transactions } from './components/Transactions';
import { Footer } from './components/Footer';
import { FinanceProvider } from './context/FinanceContext';
import { useState, useEffect } from 'react';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <FinanceProvider>
      <div className="app-container">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <main className="container-main animate-fade-in">
          {/* Summary Cards */}
          <SummaryCards />

          {/* Charts Grid */}
          <div className="charts-grid">
            <BalanceTrendChart />
            <IncomeExpenseChart />
          </div>

          {/* Breakdown Grid */}
          <div className="charts-grid">
            <SpendingBreakdown theme={theme} />
            <IncomeBreakdown theme={theme} />
          </div>

          {/* Insights */}
          <Insights />

          {/* Transactions */}
          <div style={{ marginTop: '32px' }}>
            <Transactions />
          </div>
        </main>

        <Footer />
      </div>
    </FinanceProvider>
  );
}
