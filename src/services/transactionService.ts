import { StorageService } from './storageService';
import type { Transaction } from '../models/transaction.model';

const STORAGE_KEY = 'finance_transactions';

export const TransactionService = {
  getTransactions(): Transaction[] {
    const transactions = StorageService.get<Transaction[]>(STORAGE_KEY);
    return transactions || [];
  },

  addTransaction(transaction: Omit<Transaction, 'id'>): Transaction {
    const transactions = this.getTransactions();
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString()
    };
    const updatedTransactions = [...transactions, newTransaction];
    StorageService.set(STORAGE_KEY, updatedTransactions);
    return newTransaction;
  },

  updateTransaction(id: string, updates: Partial<Transaction>): Transaction | null {
    const transactions = this.getTransactions();
    let updated: Transaction | null = null;
    const updatedTransactions = transactions.map(t => {
      if (t.id === id) {
        updated = { ...t, ...updates };
        return updated;
      }
      return t;
    });
    if (updated) {
      StorageService.set(STORAGE_KEY, updatedTransactions);
    }
    return updated;
  },

  deleteTransaction(id: string): void {
    const transactions = this.getTransactions();
    const updatedTransactions = transactions.filter(t => t.id !== id);
    StorageService.set(STORAGE_KEY, updatedTransactions);
  },

  getMonthlySummary(month: number, year: number) {
    const transactions = this.getTransactions();
    return transactions.reduce((acc, t) => {
      const d = new Date(t.date);
      if (d.getMonth() === month && d.getFullYear() === year) {
        if (t.type === 'income') acc.income += t.amount;
        else acc.expenses += t.amount;
      }
      return acc;
    }, { income: 0, expenses: 0 });
  },

  getExpensesByCategory(month: number, year: number) {
    const transactions = this.getTransactions();
    const result: Record<string, number> = {};
    
    transactions.forEach(t => {
      const d = new Date(t.date);
      if (t.type === 'expense' && d.getMonth() === month && d.getFullYear() === year) {
        result[t.category] = (result[t.category] || 0) + t.amount;
      }
    });

    return Object.entries(result).map(([name, value]) => ({ name, value }));
  }
};
