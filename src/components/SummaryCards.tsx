import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { calculateTotalBalance, calculateTotalIncome, calculateTotalExpenses, formatCurrency } from '../utils/calculations';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

export const SummaryCards: React.FC = () => {
  const { transactions } = useFinance();
  
  const totalBalance = calculateTotalBalance(transactions);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);

  const balanceTrend = transactions.filter(t => t.type === 'income').length - transactions.filter(t => t.type === 'expense').length;

  return (
    <div className="dashboard-grid">
      {/* Total Balance */}
      <div className="card" style={{ background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--primary-light) 200%)' }}>
        <div className="summary-decor"></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Total Balance</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, margin: '8px 0', color: 'var(--text-main)', fontFamily: 'Outfit' }}>
              {formatCurrency(totalBalance)}
            </p>
          </div>
          <div style={{ padding: '12px', background: 'var(--primary)', color: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)' }}>
            <Wallet size={24} />
          </div>
        </div>
        <div className={totalBalance >= 0 ? 'trend-up' : 'trend-down'} style={{ fontSize: '0.85rem', fontWeight: 600, marginTop: '8px' }}>
          {totalBalance >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(balanceTrend)} transaction net change</span>
        </div>
      </div>

      {/* Total Income */}
      <div className="card" style={{ borderBottom: '4px solid var(--success)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Total Income</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0', color: 'var(--success)', fontFamily: 'Outfit' }}>
              {formatCurrency(totalIncome)}
            </p>
          </div>
          <div style={{ padding: '12px', background: 'var(--success-bg)', color: 'var(--success)', borderRadius: '12px' }}>
            <TrendingUp size={24} />
          </div>
        </div>
        <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)', marginTop: '8px' }}>
          From {transactions.filter(t => t.type === 'income').length} income sources
        </div>
      </div>

      {/* Total Expenses */}
      <div className="card" style={{ borderBottom: '4px solid var(--danger)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Total Expenses</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0', color: 'var(--danger)', fontFamily: 'Outfit' }}>
              {formatCurrency(totalExpenses)}
            </p>
          </div>
          <div style={{ padding: '12px', background: 'var(--danger-bg)', color: 'var(--danger)', borderRadius: '12px' }}>
            <TrendingDown size={24} />
          </div>
        </div>
        <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)', marginTop: '8px' }}>
          Across {transactions.filter(t => t.type === 'expense').length} outbound transactions
        </div>
      </div>
    </div>
  );
};
