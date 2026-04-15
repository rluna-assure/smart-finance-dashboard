import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendPositive?: boolean;
}

export function StatCard({ title, value, icon, trend, trendPositive }: StatCardProps) {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: '400' }}>{title}</h4>
        <div style={{ color: 'var(--text-main)', opacity: 0.8 }}>
          {icon}
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '600', letterSpacing: '0.5px' }}>{value}</h2>
        
        {trend && (
          <div className={trendPositive === undefined ? '' : trendPositive ? 'badge badge-success' : 'badge badge-error'}>
            {trendPositive ? '+' : ''}{trend}
          </div>
        )}
      </div>
    </div>
  );
}
