import React from 'react';

// Shows all transactions in a table
const ExpenseList = ({ transactions, onDelete }) => {
  if (!transactions.length) {
    return (
      <div className="list">
        <h2>Transactions</h2>
        <p className="empty">No transactions yet. Start by adding one above.</p>
      </div>
    );
  }

  return (
    <div className="list">
      <h2>Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount (₹)</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td className={t.type === 'income' ? 'income' : 'expense'}>
                {t.type.toUpperCase()}
              </td>
              <td>{t.description}</td>
              <td>{t.category}</td>
              <td>{t.amount.toFixed(2)}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => onDelete(t.id)}
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;
