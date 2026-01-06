import React, { useState, useEffect } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import Summary from './Summary';
import Chart from './Chart';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('');
  const [savingGoal, setSavingGoal] = useState(5000);

  // Load from localStorage on first render
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedGoal = localStorage.getItem('savingGoal');

    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
    if (savedGoal) {
      setSavingGoal(Number(savedGoal));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('savingGoal', savingGoal.toString());
  }, [savingGoal]);

  // Add a new income/expense
  const addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
  };

  // Delete a transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Filter list by description or category
  const filteredTransactions = transactions.filter((t) =>
    t.description.toLowerCase().includes(filter.toLowerCase()) ||
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  // Calculate totals
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  return (
    <div className="App">
      <h1>Personal Finance Management</h1>
      <p className="subtitle">
        Track your daily expenses and savings. Designed for students and young adults.
      </p>

      <div className="top-section">
        <ExpenseForm onAdd={addTransaction} />
        <div className="goal-box">
          <h3>Savings Goal (₹)</h3>
          <input
            type="number"
            value={savingGoal}
            onChange={(e) => setSavingGoal(Number(e.target.value || 0))}
          />
          <p className="goal-note">
            Set a monthly or semester savings goal to control overspending.
          </p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search / filter by description or category..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="filter"
      />

      <Summary
        income={income}
        expenses={expenses}
        balance={balance}
        savingGoal={savingGoal}
      />

      <Chart transactions={transactions} />

      <ExpenseList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
      />
    </div>
  );
}

export default App;
