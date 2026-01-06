import React from 'react';

// Simple bar chart using divs to show expense by category
const Chart = ({ transactions }) => {
  const categoryTotals = transactions.reduce((acc, t) => {
    if (t.type === 'expense') {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {});

  const categories = Object.keys(categoryTotals);
  const max = Math.max(...Object.values(categoryTotals), 0);

  if (!categories.length) {
    return (
      <div className="chart">
        <h2>Spending by Category</h2>
        <p className="empty">No expense data to visualize yet.</p>
      </div>
    );
  }

  return (
    <div className="chart">
      <h2>Spending by Category</h2>
      <div className="chart-bars">
        {categories.map((cat) => {
          const value = categoryTotals[cat];
          const height = max ? (value / max) * 100 : 0;
          return (
            <div key={cat} className="chart-bar">
              <div
                className="chart-bar-inner"
                style={{ height: `${height}%` }}
              >
                <span className="chart-bar-value">
                  ₹ {value.toFixed(0)}
                </span>
              </div>
              <span className="chart-bar-label">{cat}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Chart;
