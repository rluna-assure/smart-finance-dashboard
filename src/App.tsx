import { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { ExpenseChart } from './components/ExpenseChart';
import { AiInsights } from './components/AiInsights';
import { useFinanceData } from './hooks/useFinanceData';
import { DollarSign, CreditCard, PiggyBank, Receipt, TrendingUp, TrendingDown } from 'lucide-react';
import { AddTransaction } from './pages/transactions/AddTransaction';
import { TransactionHistory } from './pages/transactions/TransactionHistory';
import { CategoryChart } from './components/transactions/TransactionChart';
import { TransactionService } from './services/transactionService';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { expenseData, stats, insights, isLoading, error } = useFinanceData();

  const monthlySummary = useMemo(() => {
    const today = new Date();
    return TransactionService.getMonthlySummary(today.getMonth(), today.getFullYear());
  }, [currentView]); // Re-calculate when view changes (e.g. after adding transaction)

  if (error) {
    return (
      <div className="dashboard-layout glass-panel" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--error-color)' }}>{error}</div>
      </div>
    );
  }

  if (isLoading || !stats) {
    return (
      <div className="dashboard-layout" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--accent-color)' }}>Loading financial data...</div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <>
            <div className="stats-grid">
              <StatCard 
                title="Total Balance" 
                value={`$${stats.totalBalance.toLocaleString()}`} 
                icon={<DollarSign size={24} />} 
                trend="12.5%" 
                trendPositive={true} 
              />
              <StatCard 
                title="Monthly Spending" 
                value={`$${stats.monthlySpending.toLocaleString()}`} 
                icon={<Receipt size={24} />} 
                trend="4.2%" 
                trendPositive={false} 
              />
              <StatCard 
                title="Current Month Income" 
                value={`$${monthlySummary.income.toLocaleString()}`} 
                icon={<TrendingUp size={24} />} 
              />
              <StatCard 
                title="Current Month Expenses" 
                value={`$${monthlySummary.expenses.toLocaleString()}`} 
                icon={<TrendingDown size={24} />} 
              />
            </div>

            <div className="charts-grid">
              <ExpenseChart data={expenseData} />
              <CategoryChart />
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <AiInsights insights={insights} />
            </div>
          </>
        );
      case 'add-transaction':
        return (
          <AddTransaction 
            onSuccess={() => setCurrentView('history')} 
            onCancel={() => setCurrentView('dashboard')} 
          />
        );
      case 'history':
        return <TransactionHistory />;
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar currentView={currentView} onViewChange={(view) => setCurrentView(view)} />
      
      <main className="dashboard-main">
        <header className="top-bar">
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '600' }}>
              {currentView === 'dashboard' ? 'Dashboard' : 
               currentView === 'add-transaction' ? 'Add Transaction' : 'Transaction History'}
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>
              {currentView === 'dashboard' ? "Welcome back! Here's your financial summary." : 
               currentView === 'add-transaction' ? "Log a new income or expense entry." : "Manage and track your previous transactions."}
            </p>
          </div>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderRadius: '99px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Pro Member</div>
            <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #38bdf8, #818cf8)' }}>
              RL
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
