import { useState, useContext } from 'react';
import { AppContext } from '../../context/app-context';
import '../../styles/TransactionTable.css';

export default function TransactionTable() {
  const { transactions, setTransactions, role } = useContext(AppContext);

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortOrder, setSortOrder] = useState('none');

  const [showForm, setShowForm] = useState(false);

  const [newTransaction, setNewTransaction] = useState({
    date: '',
    amount: '',
    category: '',
    type: 'expense',
  });
  let filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase()),
  );

  // Filter by type
  if (filterType !== 'all') {
    filtered = filtered.filter((t) => t.type === filterType);
  }

  // Sort
  if (sortOrder === 'asc') {
    filtered = [...filtered].sort((a, b) => a.amount - b.amount);
  } else if (sortOrder === 'desc') {
    filtered = [...filtered].sort((a, b) => b.amount - a.amount);
  }

  // Add Transaction
  const handleAdd = () => {
    if (
      !newTransaction.date ||
      !newTransaction.amount ||
      !newTransaction.category
    )
      return;

    const newEntry = {
      ...newTransaction,
      id: Date.now(),
      amount: Number(newTransaction.amount),
    };

    setTransactions([newEntry, ...transactions]);

    setNewTransaction({
      date: '',
      amount: '',
      category: '',
      type: 'expense',
    });

    setShowForm(false);
  };

  return (
    <div className="table-container">
      <h3>Transactions</h3>
      {role === 'admin' && (
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add Transaction
        </button>
      )}
      {showForm && (
        <div className="form-container">
          <input
            type="date"
            value={newTransaction.date}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, date: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Amount"
            value={newTransaction.amount}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, amount: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Category"
            value={newTransaction.category}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, category: e.target.value })
            }
          />

          <select
            value={newTransaction.type}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, type: e.target.value })
            }
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button onClick={handleAdd}>Add</button>
        </div>
      )}
      <div className="controls">
        <div className="input-group">
          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="select-group">
          <select onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="select-group">
          <select onChange={(e) => setSortOrder(e.target.value)}>
            <option value="none">Sort By</option>
            <option value="asc">Amount ↑</option>
            <option value="desc">Amount ↓</option>
          </select>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length > 0 ? (
            filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td className={t.type}>{t.type}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-data">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
