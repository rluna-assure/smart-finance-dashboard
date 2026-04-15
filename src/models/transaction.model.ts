export type TransactionType = 'income' | 'expense';

export type Currency = 'USD' | 'EUR' | 'BOB';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  subcategory: string;
  currency: Currency;
  date: string; // ISO date string
  note?: string;
}
