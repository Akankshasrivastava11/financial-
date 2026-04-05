import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  getHighestSpendingCategory, 
  calculateTotalIncome, 
  calculateTotalExpenses,
  getMonthlyData,
  getSpendingByCategory,
} from '../utils/calculations';

export const Insights: React.FC = () => {
  const { transactions } = useFinance();
  
  const highestSpending = getHighestSpendingCategory(transactions);
  const monthlyData = getMonthlyData(transactions);
  const monthlyEntries = Object.entries(monthlyData).sort(([a], [b]) => a.localeCompare(b));
  const spendingByCategory = getSpendingByCategory(transactions);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  
  // Calculate insights
  const incomeToExpenseRatio = totalIncome > 0 ? ((totalExpenses / totalIncome) * 100).toFixed(1) : 0;
  
  let monthlyTrend = 'stable';
  if (monthlyEntries.length >= 2) {
    const latestMonth = monthlyEntries[monthlyEntries.length - 1][1];
    const previousMonth = monthlyEntries[monthlyEntries.length - 2][1];
    const latestBalance = latestMonth.income - latestMonth.expense;
    const previousBalance = previousMonth.income - previousMonth.expense;
    monthlyTrend = latestBalance > previousBalance ? 'improving' : latestBalance < previousBalance ? 'declining' : 'stable';
  }

  const averageExpense = totalExpenses > 0 ? (totalExpenses / transactions.filter(t => t.type === 'expense').length).toFixed(2) : 0;
  
  const categoryCount = Object.keys(spendingByCategory).length;
  const diversityStatus = categoryCount > 4 ? 'well diversified' : categoryCount > 2 ? 'moderately diversified' : 'concentrated';

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-900 mb-6">💡 Financial Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Highest Spending Category */}
        {highestSpending && (
          <div className="bg-gradient-to-br from-orange-50 to-white p-4 rounded-lg border border-orange-100">
            <div className="text-sm text-orange-700 font-medium mb-1">🔝 Highest Spending</div>
            <p className="text-2xl font-bold text-orange-600">{highestSpending.category}</p>
            <p className="text-xs text-gray-600 mt-2">${highestSpending.amount.toFixed(2)} spent in this category</p>
          </div>
        )}

        {/* Income to Expense Ratio */}
        <div className="bg-gradient-to-br from-purple-50 to-white p-4 rounded-lg border border-purple-100">
          <div className="text-sm text-purple-700 font-medium mb-1">📊 Expense Ratio</div>
          <p className="text-2xl font-bold text-purple-600">{incomeToExpenseRatio}%</p>
          <p className="text-xs text-gray-600 mt-2">of your income is spent on expenses</p>
        </div>

        {/* Monthly Trend */}
        <div className={`bg-gradient-to-br p-4 rounded-lg border ${
          monthlyTrend === 'improving' 
            ? 'from-green-50 to-white border-green-100' 
            : monthlyTrend === 'declining'
            ? 'from-red-50 to-white border-red-100'
            : 'from-blue-50 to-white border-blue-100'
        }`}>
          <div className={`text-sm font-medium mb-1 ${
            monthlyTrend === 'improving' 
              ? 'text-green-700' 
              : monthlyTrend === 'declining'
              ? 'text-red-700'
              : 'text-blue-700'
          }`}>
            📈 Monthly Trend
          </div>
          <p className={`text-2xl font-bold ${
            monthlyTrend === 'improving' 
              ? 'text-green-600' 
              : monthlyTrend === 'declining'
              ? 'text-red-600'
              : 'text-blue-600'
          }`}>
            {monthlyTrend.charAt(0).toUpperCase() + monthlyTrend.slice(1)}
          </p>
          <p className="text-xs text-gray-600 mt-2">Your finances are {monthlyTrend}</p>
        </div>

        {/* Average Transaction */}
        <div className="bg-gradient-to-br from-indigo-50 to-white p-4 rounded-lg border border-indigo-100">
          <div className="text-sm text-indigo-700 font-medium mb-1">💰 Avg. Expense</div>
          <p className="text-2xl font-bold text-indigo-600">${averageExpense}</p>
          <p className="text-xs text-gray-600 mt-2">per transaction</p>
        </div>

        {/* Spending Diversification */}
        <div className="bg-gradient-to-br from-cyan-50 to-white p-4 rounded-lg border border-cyan-100">
          <div className="text-sm text-cyan-700 font-medium mb-1">🎯 Diversification</div>
          <p className="text-2xl font-bold text-cyan-600 capitalize">{diversityStatus}</p>
          <p className="text-xs text-gray-600 mt-2">across {categoryCount} spending categories</p>
        </div>

        {/* Savings Status */}
        <div className={`bg-gradient-to-br p-4 rounded-lg border ${
          totalIncome > totalExpenses
            ? 'from-green-50 to-white border-green-100'
            : 'from-red-50 to-white border-red-100'
        }`}>
          <div className={`text-sm font-medium mb-1 ${
            totalIncome > totalExpenses
              ? 'text-green-700'
              : 'text-red-700'
          }`}>
            🏦 Savings Status
          </div>
          <p className={`text-2xl font-bold ${
            totalIncome > totalExpenses
              ? 'text-green-600'
              : 'text-red-600'
          }`}>
            ${(totalIncome - totalExpenses).toFixed(2)}
          </p>
          <p className="text-xs text-gray-600 mt-2">
            {totalIncome > totalExpenses ? 'Surplus - Great job!' : 'Deficit - Watch your spending'}
          </p>
        </div>
      </div>
    </div>
  );
};
