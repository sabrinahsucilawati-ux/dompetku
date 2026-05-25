'use client';
import { useState, useEffect } from 'react';
import { Transaction } from './types';

const KEY = 'dompetku_transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setTransactions(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  const save = (data: Transaction[]) => {
    setTransactions(data);
    localStorage.setItem(KEY, JSON.stringify(data));
  };

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newT: Transaction = { ...t, id: Date.now().toString() };
    save([newT, ...transactions]);
  };

  const editTransaction = (id: string, updates: Partial<Transaction>) => {
    save(transactions.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTransaction = (id: string) => {
    save(transactions.filter(t => t.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return {
    transactions,
    loaded,
    addTransaction,
    editTransaction,
    deleteTransaction,
    totalIncome,
    totalExpense,
    balance,
  };
}
