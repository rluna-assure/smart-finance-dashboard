import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { ExpenseChart } from './components/ExpenseChart';
import { AiInsights } from './components/AiInsights';
import { useFinanceData } from './hooks/useFinanceData';
import { DollarSign, CreditCard, PiggyBank, Receipt } from 'lucide-react';
import './index.css';

function App() {
  const { expenseData, stats, insights, isLoading, error } = useFinanceData();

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

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <main className="dashboard-main">
        <header className="top-bar">
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '600' }}>Dashboard</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back! Here's your financial summary.</p>
          </div>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderRadius: '99px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Pro Member</div>
            <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #38bdf8, #818cf8)' }}>
              RL
            </div>
          </div>
        </header>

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
            title="Savings Rate" 
            value={`${stats.savingsRate}%`} 
            icon={<PiggyBank size={24} />} 
            trend="1.5%" 
            trendPositive={true} 
          />
          <StatCard 
            title="Active Subscriptions" 
            value={stats.activeSubscriptions} 
            icon={<CreditCard size={24} />} 
          />
        </div>

        <div className="charts-grid">
          <ExpenseChart data={expenseData} />
          <AiInsights insights={insights} />
        </div>
      </main>
    </div>
  );
}

export default App;
