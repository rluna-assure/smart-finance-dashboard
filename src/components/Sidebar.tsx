import { LayoutDashboard, PlusCircle, History, Wallet, TrendingUp, CreditCard, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { id: 'add-transaction', icon: <PlusCircle size={20} />, label: 'Add Transaction' },
    { id: 'history', icon: <History size={20} />, label: 'History' },
  ];

  return (
    <aside className="sidebar glass-panel" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', borderLeft: 'none', borderTop: 'none', borderBottom: 'none', borderRadius: '0 16px 16px 0' }}>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-color)', color: '#fff', fontWeight: 'bold', fontSize: '1.2rem' }}>S</div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', letterSpacing: '0.5px' }}>SmartFi</h2>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              if (typeof onViewChange === 'function') {
                onViewChange(item.id);
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              cursor: 'pointer',
              color: currentView === item.id ? 'var(--text-main)' : 'var(--text-muted)',
              background: currentView === item.id ? 'rgba(255,255,255,0.08)' : 'transparent',
              transition: 'all 0.2s ease',
              opacity: 1
            }}
          >
            {item.icon}
            <span style={{ fontWeight: currentView === item.id ? '500' : '400' }}>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', cursor: 'pointer', color: 'var(--error-color)' }}>
        <LogOut size={20} />
        <span>Log out</span>
      </div>
    </aside>
  );
}
