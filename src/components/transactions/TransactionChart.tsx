import { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { TransactionService } from '../../services/transactionService';

ChartJS.register(ArcElement, Tooltip, Legend);

export function CategoryChart() {
  const data = useMemo(() => {
    const today = new Date();
    const categories = TransactionService.getExpensesByCategory(today.getMonth(), today.getFullYear());
    
    // Modern harmonious colors
    const colors = [
      '#38bdf8', '#818cf8', '#fb7185', '#34d399', '#fbbf24', '#a78bfa', '#94a3b8'
    ];

    return {
      labels: categories.map(c => c.name),
      datasets: [
        {
          data: categories.map(c => c.value),
          backgroundColor: colors.slice(0, categories.length),
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 2,
        },
      ],
    };
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
          padding: 20,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 12,
        titleColor: '#fff',
        bodyColor: 'rgba(255, 255, 255, 0.7)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      }
    },
  };

  if (data.labels.length === 0) {
    return (
      <div className="glass-panel" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
        No expense data for this month.
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Expenses by Category</h3>
      <div style={{ flex: 1, position: 'relative' }}>
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}
