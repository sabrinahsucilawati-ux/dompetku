'use client';
import { useState, useEffect } from 'react';
import { useTransactions } from '@/lib/useTransactions';
import { Transaction } from '@/lib/types';
import { SEED_TRANSACTIONS } from '@/lib/seed';
import { formatRp } from '@/lib/format';
import { exportToExcel } from '@/lib/export';
import TransactionModal from '@/components/TransactionModal';
import TransactionList from '@/components/TransactionList';
import Stats from '@/components/Stats';
import { Plus, BarChart2, List, Download } from 'lucide-react';

type Tab = 'list' | 'stats';

export default function Home() {
  const { transactions, loaded, addTransaction, editTransaction, deleteTransaction, totalIncome, totalExpense, balance } = useTransactions();
  const [tab, setTab] = useState<Tab>('list');
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<Transaction | undefined>();
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const key = 'dompetku_seeded_v1';
    if (!localStorage.getItem(key) && transactions.length === 0) {
      localStorage.setItem('dompetku_transactions', JSON.stringify(SEED_TRANSACTIONS));
      localStorage.setItem(key, '1');
      window.location.reload();
      return;
    }
    setSeeded(true);
  }, [loaded]);

  const handleEdit = (t: Transaction) => { setEditTarget(t); setShowModal(true); };
  const handleSave = (data: Omit<Transaction, 'id'>) => {
    if (editTarget) { editTransaction(editTarget.id, data); setEditTarget(undefined); }
    else addTransaction(data);
  };
  const handleDelete = (id: string) => { if (confirm('Hapus transaksi ini?')) deleteTransaction(id); };

  if (!loaded || !seeded) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
      <div className="font-serif text-2xl" style={{ color: 'var(--sand)' }}>Memuat dompet...</div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      <header className="sticky top-0 z-40" style={{ background: 'rgba(247,243,238,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--cream-dark)' }}>
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl" style={{ color: 'var(--bark)' }}>Dompetku <span style={{ color: 'var(--sand)' }}>✦</span></h1>
            <p className="text-xs" style={{ color: 'var(--bark-light)' }}>Diary keuangan harian</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => exportToExcel(transactions)} className="btn-ghost flex items-center gap-1.5 px-3 py-2 text-sm">
              <Download size={14} /> Excel
            </button>
            <button onClick={() => { setEditTarget(undefined); setShowModal(true); }} className="btn-primary flex items-center gap-1.5 px-3 py-2 text-sm">
              <Plus size={14} /> Catat
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5">
        <div className="rounded-2xl p-5 mb-5 relative overflow-hidden" style={{ background: 'var(--bark)' }}>
          <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10" style={{ background: 'var(--sand)' }} />
          <p className="text-xs mb-1 relative" style={{ color: 'var(--sand)' }}>Saldo sekarang</p>
          <p className="font-serif text-4xl font-light relative" style={{ color: balance >= 0 ? '#C9E8B0' : '#F4A79A' }}>
            {formatRp(Math.abs(balance))}{balance < 0 && <span className="text-lg ml-1 opacity-70">minus</span>}
          </p>
          <div className="flex gap-4 mt-4 relative">
            <div><p className="text-xs" style={{ color: 'var(--bark-light)' }}>Masuk</p><p className="text-sm font-medium mt-0.5" style={{ color: '#C9E8B0' }}>+{formatRp(totalIncome)}</p></div>
            <div className="w-px" style={{ background: 'var(--bark-mid)' }} />
            <div><p className="text-xs" style={{ color: 'var(--bark-light)' }}>Keluar</p><p className="text-sm font-medium mt-0.5" style={{ color: '#F4A79A' }}>-{formatRp(totalExpense)}</p></div>
            <div className="w-px" style={{ background: 'var(--bark-mid)' }} />
            <div><p className="text-xs" style={{ color: 'var(--bark-light)' }}>Transaksi</p><p className="text-sm font-medium mt-0.5" style={{ color: 'var(--sand)' }}>{transactions.length}</p></div>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          {([['list', List, 'Transaksi'], ['stats', BarChart2, 'Statistik']] as const).map(([id, Icon, label]) => (
            <button key={id} onClick={() => setTab(id as Tab)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={tab === id ? { background: 'var(--bark)', color: 'var(--cream)' } : { background: 'white', color: 'var(--bark-light)', border: '1px solid var(--cream-dark)' }}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {tab === 'list' && <TransactionList transactions={transactions} onEdit={handleEdit} onDelete={handleDelete} />}
        {tab === 'stats' && <Stats transactions={transactions} />}

        <div className="fixed bottom-6 right-4 sm:hidden z-40">
          <button onClick={() => { setEditTarget(undefined); setShowModal(true); }}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
            style={{ background: 'var(--bark)', color: 'var(--cream)' }}>
            <Plus size={22} />
          </button>
        </div>
      </main>

      {showModal && (
        <TransactionModal transaction={editTarget} onSave={handleSave} onClose={() => { setShowModal(false); setEditTarget(undefined); }} />
      )}
    </div>
  );
}
