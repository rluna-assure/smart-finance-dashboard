export interface ExpenseData {
  month: string;
  amount: number;
}

export interface FinanceStats {
  totalBalance: number;
  monthlySpending: number;
  savingsRate: number;
  activeSubscriptions: number;
}

export interface AIInsight {
  id: string;
  type: 'warning' | 'tip' | 'success';
  message: string;
}

/**
 * Service to handle data fetching and logic separately from components and hooks
 */
export const FinanceService = {
  
  async getExpenseData(): Promise<ExpenseData[]> {
    // Simulating API call
    return new Promise((resolve) => setTimeout(() => {
      resolve([
        { month: 'Jan', amount: 3200 },
        { month: 'Feb', amount: 2800 },
        { month: 'Mar', amount: 3500 },
        { month: 'Apr', amount: 3100 },
        { month: 'May', amount: 2400 },
        { month: 'Jun', amount: 4100 },
        { month: 'Jul', amount: 2900 },
      ]);
    }, 600));
  },

  async getFinanceStats(): Promise<FinanceStats> {
    // Simulating API call
    return new Promise((resolve) => setTimeout(() => {
      resolve({
        totalBalance: 45231.89,
        monthlySpending: 2900.00,
        savingsRate: 18.5,
        activeSubscriptions: 8
      });
    }, 400));
  },

  async getAIInsights(): Promise<AIInsight[]> {
    // Simulating AI analysis API call
    return new Promise((resolve) => setTimeout(() => {
      resolve([
        {
          id: '1',
          type: 'warning',
          message: 'Your spending on "Dining Out" has increased by 34% compared to last month. Consider reducing it to meet your savings goal.'
        },
        {
          id: '2',
          type: 'tip',
          message: 'You have 3 inactive subscriptions this quarter. Canceling them could save you $45/month.'
        },
        {
          id: '3',
          type: 'success',
          message: 'Great job! Your savings rate is in the top 15% of users in your demographic.'
        }
      ]);
    }, 800));
  }
};
