import { useContext } from 'react';
import { AppContext } from '../../context/app-context';
import '../../styles/Insights.css';

function Insights() {
  const { transactions } = useContext(AppContext);
  let income = 0;
  let expense = 0;
  const categoryMap = {};
  transactions.forEach((t) => {
    if (t.type === 'income') {
      income += t.amount;
    } else {
      expense += t.amount;

      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });
  let highestCategory = 'N/A';
  let max = 0;

  for (let key in categoryMap) {
    if (categoryMap[key] > max) {
      max = categoryMap[key];
      highestCategory = key;
    }
  }
  return (
    <div className="insights-container">
      <h3>Insights</h3>

      <div className="insights-cards">
        <div className="insight-card">
          <h4>Highest Spending</h4>
          <p>{highestCategory}</p>
        </div>

        <div className="insight-card">
          <h4>Total Income</h4>
          <p>₹{income}</p>
        </div>

        <div className="insight-card">
          <h4>Total Expense</h4>
          <p>₹{expense}</p>
        </div>
      </div>

      <div
        className={`insight-message-card ${
          expense > income ? 'warning-card' : 'success-card'
        }`}
      >
        <div className="message-icon">{expense > income ? '⚠️' : '✅'}</div>

        <div className="message-text">
          {expense > income
            ? 'You are spending more than your income.'
            : 'Your finances are balanced.'}
        </div>
      </div>
    </div>
  );
}

export default Insights;
