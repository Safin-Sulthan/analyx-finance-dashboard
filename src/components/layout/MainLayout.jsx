import '../../styles/MainLayout.css';
import { useContext } from 'react';
import { AppContext } from '../../context/app-context';
import { ThemeContext } from '../../context/ThemeContext';

export default function MainLayout({ children }) {
  const { role, setRole, setActivePage, activePage } = useContext(AppContext);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
// Map page names to display titles
  const getPageTitle = (page) => {
    const titles = {
      home: 'Home',
      dashboard: 'Dashboard',
      transactions: 'Transactions',
      insights: 'Insights',
    };
    return titles[page] || 'Dashboard';
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 className="logo">ANALYX</h2>

        <nav>
          <ul>
            <li onClick={() => setActivePage('home')}>Home</li>
            <li onClick={() => setActivePage('dashboard')}>Dashboard</li>
            <li onClick={() => setActivePage('transactions')}>Transactions</li>
            <li onClick={() => setActivePage('insights')}>Insights</li>
          </ul>
        </nav>
      </aside>

      <div className="main">
        <header className="navbar">
          <h3>{getPageTitle(activePage)}</h3>

          <div className="nav-actions">
            <select
              className="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title="Toggle dark mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </header>

        <div className="content">{children}</div>
      </div>
    </div>
  );
}
