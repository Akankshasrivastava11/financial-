import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { getSpendingByCategory, getIncomeByCategory } from '../utils/calculations';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

interface BreakdownProps {
  theme: 'light' | 'dark';
}

export const SpendingBreakdown: React.FC<BreakdownProps> = ({ theme }) => {
  const { transactions } = useFinance();
  const spendingByCategory = getSpendingByCategory(transactions);

  const chartData = Object.entries(spendingByCategory).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2)),
  }));

  if (chartData.length === 0) {
    return (
      <div className="card h-96 flex items-center justify-center">
        <p className="text-gray-500">No expense data available</p>
      </div>
    );
  }

  return (
    <div className={`card ${theme === 'dark' ? 'bg-gray-800' : ''}`}>
      <h2 className="text-xl font-bold text-gray-900 mb-6">🍰 Spending Breakdown</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: $${value.toFixed(0)}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${(value as number).toFixed(2)}`} />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {chartData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-sm text-gray-600">{item.name}</span>
            <span className="text-sm font-semibold text-gray-900 ml-auto">${item.value.toFixed(0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const IncomeBreakdown: React.FC<BreakdownProps> = ({ theme }) => {
  const { transactions } = useFinance();
  const incomeByCategory = getIncomeByCategory(transactions);

  const chartData = Object.entries(incomeByCategory).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2)),
  }));

  if (chartData.length === 0) {
    return (
      <div className="card h-96 flex items-center justify-center">
        <p className="text-gray-500">No income data available</p>
      </div>
    );
  }

  return (
    <div className={`card ${theme === 'dark' ? 'bg-gray-800' : ''}`}>
      <h2 className="text-xl font-bold text-gray-900 mb-6">💵 Income Sources</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: $${value.toFixed(0)}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${(value as number).toFixed(2)}`} />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {chartData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-sm text-gray-600">{item.name}</span>
            <span className="text-sm font-semibold text-gray-900 ml-auto">${item.value.toFixed(0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
