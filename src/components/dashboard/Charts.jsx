import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import '../../styles/Charts.css';
import { useContext } from 'react';
import { AppContext } from '../../context/app-context';

export default function Charts() {
  const { transactions } = useContext(AppContext);
  const lineData = transactions.reduce((acc, t) => {
    const lastBalance = acc[acc.length - 1]?.balance ?? 0;
    const newBalance =
      lastBalance + (t.type === 'income' ? t.amount : -t.amount);
    acc.push({
      date: t.date,
      balance: newBalance,
    });
    return acc;
  }, []);

  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === 'expense') {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="charts">
      <div className="chart-box">
        <h4>Balance Trend</h4>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="balance" stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-box">
        <h4>Spending Breakdown</h4>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={80}>
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
