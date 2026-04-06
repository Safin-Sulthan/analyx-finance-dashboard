import { useState, useEffect } from 'react';
import { AppContext } from './app-context';
import { ThemeContext } from './ThemeContext';
import transactionsData from '../data/transactions';

export default function AppProvider({ children }) {
  // Load from localStorage or use defaults
  const [role, setRole] = useState(
    () => localStorage.getItem('role') || 'viewer',
  );
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : transactionsData;
  });
  const [activePage, setActivePage] = useState(
    () => localStorage.getItem('activePage') || 'dashboard',
  );
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('isDarkMode');
    return saved ? JSON.parse(saved) : false;
  });
  useEffect(() => {
    const applyTheme = (isDark) => {
      if (isDark) {
        document.documentElement.classList.add('dark-mode');
      } else {
        document.documentElement.classList.remove('dark-mode');
      }
    };

    applyTheme(isDarkMode);
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Persist to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('activePage', activePage);
  }, [activePage]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <AppContext.Provider
        value={{
          role,
          setRole,
          transactions,
          setTransactions,
          activePage,
          setActivePage,
        }}
      >
        {children}
      </AppContext.Provider>
    </ThemeContext.Provider>
  );
}
