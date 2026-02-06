export type AccountType = 'cash' | 'bank' | 'card' | 'brokerage';

export interface Account {
  id: number;
  name: string;
  type: AccountType;
  currency: string; // ISO code
  createdAt: number;
}

export type TransactionType = 'expense' | 'income' | 'transfer';

export interface Transaction {
  id: number;
  accountId: number;
  date: number; // epoch ms
  amount: number; // signed in account currency
  category: string;
  description?: string;
  type: TransactionType;
  tag?: string;
  createdAt: number;
}

export type SecurityType = 'stock' | 'bond' | 'fund' | 'crypto';

export interface Security {
  id: number;
  symbol: string;
  name: string;
  type: SecurityType;
  currency: string;
}

export interface Order {
  id: number;
  securityId: number;
  accountId: number; // brokerage account
  date: number;
  quantity: number; // positive buy, negative sell
  price: number; // per unit in security currency
  fee: number;
}

export interface Dividend {
  id: number;
  securityId: number;
  accountId: number;
  date: number;
  amount: number; // in account currency
}