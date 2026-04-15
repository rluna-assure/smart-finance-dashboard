import { useState, useEffect } from 'react';
import { FinanceService } from '../services/financeService';
import type { ExpenseData, FinanceStats, AIInsight } from '../services/financeService';

export function useFinanceData() {
  const [expenseData, setExpenseData] = useState<ExpenseData[]>([]);
  const [stats, setStats] = useState<FinanceStats | null>(null);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setIsLoading(true);
        // Fetch all data in parallel for efficiency
        const [expensesRes, statsRes, insightsRes] = await Promise.all([
          FinanceService.getExpenseData(),
          FinanceService.getFinanceStats(),
          FinanceService.getAIInsights()
        ]);

        if (isMounted) {
          setExpenseData(expensesRes);
          setStats(statsRes);
          setInsights(insightsRes);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to load financial data. Please try again later.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    expenseData,
    stats,
    insights,
    isLoading,
    error
  };
}
