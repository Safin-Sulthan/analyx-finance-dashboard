import { useContext } from 'react';
import MainLayout from './components/layout/MainLayout.jsx';
import Home from './components/home/Home.jsx';
import SummaryCards from './components/dashboard/Summarycards.jsx';
import Charts from './components/dashboard/Charts.jsx';
import TransactionTable from './components/transactions/TransactionTable.jsx';
import Insights from './components/insights/Insights.jsx';
import { AppContext } from './context/app-context';

function App() {
  const { activePage } = useContext(AppContext);
  return (
    <MainLayout>
      {activePage === 'home' && <Home />}

      {activePage === 'dashboard' && (
        <>
          <SummaryCards />
          <Charts />
          <Insights />
        </>
      )}

      {activePage === 'transactions' && <TransactionTable />}

      {activePage === 'insights' && <Insights />}
    </MainLayout>
  );
}

export default App;
