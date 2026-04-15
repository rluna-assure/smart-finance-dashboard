import { LayoutDashboard, Wallet, TrendingUp, CreditCard, Settings, LogOut } from 'lucide-react';

export function Sidebar() {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: true },
    { icon: <Wallet size={20} />, label: 'My Wallet', active: false },
    { icon: <TrendingUp size={20} />, label: 'Analytics', active: false },
    { icon: <CreditCard size={20} />, label: 'Cards', active: false },
    { icon: <Settings size={20} />, label: 'Settings', active: false },
  ];

  return (
    <aside className="sidebar glass-panel" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', borderLeft: 'none', borderTop: 'none', borderBottom: 'none', borderRadius: '0 16px 16px 0' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-color)', color: '#fff', fontWeight: 'bold', fontSize: '1.2rem' }}>S</div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', letterSpacing: '0.5px' }}>SmartFi</h2>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {menuItems.map((item, index) => (
          <div 
            key={index} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem', 
              padding: '0.75rem 1rem', 
              borderRadius: '12px',
              cursor: 'pointer',
              color: item.active ? 'var(--text-main)' : 'var(--text-muted)',
              background: item.active ? 'rgba(255,255,255,0.08)' : 'transparent',
              transition: 'all 0.2s ease'
            }}
          >
            {item.icon}
            <span style={{ fontWeight: item.active ? '500' : '400' }}>{item.label}</span>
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
