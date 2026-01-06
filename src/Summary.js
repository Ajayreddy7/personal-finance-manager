import React from 'react';

// Shows totals + progress towards saving goal
const Summary = ({ income, expenses, balance, savingGoal }) => {
  const progress =
    savingGoal > 0 ? Math.min((balance / savingGoal) * 100, 100) : 0;

  return (
    <div className="summary">
      <div className="card income">
        <h3>Total Income</h3>
        <p>₹ {income.toFixed(2)}</p>
      </div>

      <div className="card expense">
        <h3>Total Expenses</h3>
        <p>₹ {expenses.toFixed(2)}</p>
      </div>

      <div className="card balance">
        <h3>Current Balance</h3>
        <p>₹ {balance.toFixed(2)}</p>
      </div>

      <div className="card goal">
        <h3>Savings Goal</h3>
        <p>Target: ₹ {savingGoal.toFixed(2)}</p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p>{progress.toFixed(1)}% of goal reached</p>
      </div>
    </div>
  );
};

export default Summary;
