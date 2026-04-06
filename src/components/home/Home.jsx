import { useContext } from 'react';
import { AppContext } from '../../context/app-context';
import '../../styles/Home.css';

export default function Home() {
  const { setActivePage } = useContext(AppContext);

  return (
    <div className="home-container">
      <div className="home-content">
        <h2>Welcome to ANALYX</h2>
        <p>
          Track your finances and gain insights easily. Manage your income,
          expenses, and get intelligent insights about your spending patterns.
        </p>

        <button className="home-btn" onClick={() => setActivePage('dashboard')}>
          Go to Dashboard
        </button>

        <div className="home-features">
          <div className="home-feature">
            <div className="home-feature-icon">📊</div>
            <div className="home-feature-title">Analytics</div>
          </div>
          <div className="home-feature">
            <div className="home-feature-icon">💰</div>
            <div className="home-feature-title">Tracking</div>
          </div>
          <div className="home-feature">
            <div className="home-feature-icon">📈</div>
            <div className="home-feature-title">Reports</div>
          </div>
          <div className="home-feature">
            <div className="home-feature-icon">🔒</div>
            <div className="home-feature-title">Secure</div>
          </div>
        </div>
      </div>
    </div>
  );
}
