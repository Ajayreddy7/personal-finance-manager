import React, { useState } from 'react';

// Form to add income / expense
const ExpenseForm = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [type, setType] = useState('expense');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) {
      return;
    }

    onAdd({
      description,
      amount: parseFloat(amount),
      category,
      type,
      date: new Date().toISOString().slice(0, 10) // yyyy-mm-dd
    });

    setDescription('');
    setAmount('');
    setCategory('Food');
    setType('expense');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Transaction</h3>

      <input
        type="text"
        placeholder="Description (e.g. Lunch, Scholarship)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Rent</option>
        <option>Transport</option>
        <option>Entertainment</option>
        <option>Shopping</option>
        <option>Education</option>
        <option>Other</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button type="submit">Add</button>
    </form>
  );
};

export default ExpenseForm;
