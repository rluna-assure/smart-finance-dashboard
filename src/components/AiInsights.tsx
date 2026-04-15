import type { AIInsight } from '../services/financeService';
import { AlertCircle, Lightbulb, CheckCircle2 } from 'lucide-react';

interface AiInsightsProps {
  insights: AIInsight[];
}

export function AiInsights({ insights }: AiInsightsProps) {
  
  const getIcon = (type: string) => {
    switch(type) {
      case 'warning': return <AlertCircle size={20} color="var(--warning-color)" />;
      case 'tip': return <Lightbulb size={20} color="var(--accent-color)" />;
      case 'success': return <CheckCircle2 size={20} color="var(--success-color)" />;
      default: return <Lightbulb size={20} />;
    }
  };

  return (
    <div className="glass-card ai-glow-border" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-color)' }}>
          <Lightbulb size={18} />
        </div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '500' }}>AI Financial Insights</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
        {insights.map(insight => (
          <div key={insight.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ minWidth: '24px' }}>
              {getIcon(insight.type)}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              {insight.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
