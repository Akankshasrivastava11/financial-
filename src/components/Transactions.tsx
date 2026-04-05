import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate, getAllCategories } from '../utils/calculations';
import { TransactionForm } from './TransactionForm';
import { Search, Filter, Plus, X, Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const Transactions: React.FC = () => {
  const { getFilteredTransactions, setFilters, filters, role, deleteTransaction } = useFinance();
  const [showForm, setShowForm] = useState(false);
  const filteredTransactions = getFilteredTransactions();
  const allCategories = getAllCategories(useFinance().transactions);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, searchTerm: e.target.value });
  };

  const handleTypeFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, type: e.target.value as any });
  };

  const handleCategoryFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, category: e.target.value });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, sortBy: e.target.value as any });
  };

  const handleDelete = (id: string) => {
    deleteTransaction(id);
  };

  return (
    <div className="card animate-fade-in" style={{ padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={24} className="text-primary" />
          Transactions
        </h2>
        {role === 'admin' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className={`btn ${showForm ? 'btn-secondary' : 'btn-primary'}`}
          >
            {showForm ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Add Transaction</>}
          </button>
        )}
      </div>

      {showForm && role === 'admin' && (
        <div style={{ marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid var(--border-color)' }}>
          <TransactionForm onClose={() => setShowForm(false)} />
        </div>
      )}

      {/* Filters Grid */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'minmax(200px, 2fr) repeat(3, minmax(120px, 1fr))', marginBottom: '32px' }}>
        <div className="input-group">
          <label>Search</label>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search..."
              value={filters.searchTerm}
              onChange={handleSearchChange}
              className="input-field"
              style={{ width: '100%', paddingLeft: '36px' }}
            />
          </div>
        </div>

        <div className="input-group">
          <label>Type</label>
          <select value={filters.type} onChange={handleTypeFilter} className="input-field">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="input-group">
          <label>Category</label>
          <select value={filters.category} onChange={handleCategoryFilter} className="input-field">
            <option value="all">All Categories</option>
            {allCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label>Sort By</label>
          <select value={filters.sortBy} onChange={handleSortChange} className="input-field">
            <option value="date">Date (Newest)</option>
            <option value="amount">Amount (Highest)</option>
          </select>
        </div>
      </div>

      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
        Showing {filteredTransactions.length} of {useFinance().transactions.length} transactions
      </div>

      {/* Table Area */}
      <div className="table-container" style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        {filteredTransactions.length === 0 ? (
          <div style={{ padding: '64px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Search size={48} style={{ opacity: 0.3, margin: '0 auto 16px auto' }} />
            <p style={{ fontSize: '1.2rem', fontWeight: 500, color: 'var(--text-main)' }}>No transactions found</p>
            <p style={{ marginTop: '8px' }}>Try adjusting your filters or add a new transaction.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                {role === 'admin' && <th style={{ textAlign: 'center' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(transaction => (
                <tr key={transaction.id}>
                  <td style={{ fontSize: '0.9rem' }}>{formatDate(transaction.date)}</td>
                  <td style={{ fontWeight: 500 }}>{transaction.description}</td>
                  <td style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{transaction.category}</td>
                  <td>
                    {transaction.type === 'income' ? (
                      <span className="badge badge-income" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <ArrowUpRight size={14} /> Income
                      </span>
                    ) : (
                      <span className="badge badge-expense" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <ArrowDownRight size={14} /> Expense
                      </span>
                    )}
                  </td>
                  <td style={{ 
                    textAlign: 'right', 
                    fontWeight: 600, 
                    color: transaction.type === 'income' ? 'var(--success)' : 'var(--text-main)',
                    fontFamily: 'Outfit'
                  }}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </td>
                  {role === 'admin' && (
                    <td style={{ textAlign: 'center' }}>
                      <button 
                        onClick={() => handleDelete(transaction.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '8px', opacity: 0.7, transition: 'opacity 0.2s' }}
                        title="Delete transaction"
                        onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                        onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
