import '../../styles/SummaryCards.css';
import { useContext } from 'react';
import { AppContext } from '../../context/app-context';

export default function SummaryCards() {
  const { transactions } = useContext(AppContext);
  const tot_income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const tot_expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = tot_income - tot_expense;
  return (
    <div className="cards">
      <div className="balance card">
        <h4>Balance</h4>
        <p>₹{balance}</p>
      </div>
      <div className="income card">
        <h4>Income</h4>
        <p>₹{tot_income}</p>
      </div>
      <div className="expense card">
        <h4>Expense</h4>
        <p>₹{tot_expense}</p>
      </div>
    </div>
  );
}
