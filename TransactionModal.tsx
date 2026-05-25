'use client';
import { useState, useEffect } from 'react';
import { Transaction, Category, CATEGORY_LABELS, TransactionType } from '@/lib/types';
import { X } from 'lucide-react';

interface Props {
  transaction?: Transaction;
  onSave: (data: Omit<Transaction, 'id'>) => void;
  onClose: () => void;
}

export default function TransactionModal({ transaction, onSave, onClose }: Props) {
  const [type, setType] = useState<TransactionType>(transaction?.type ?? 'expense');
  const [date, setDate] = useState(transaction?.date ?? new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState(transaction?.description ?? '');
  const [amount, setAmount] = useState(transaction?.amount?.toString() ?? '');
  const [category, setCategory] = useState<Category>(transaction?.category ?? 'makan_minum');
  const [note, setNote] = useState(transaction?.note ?? '');

  const categories = Object.entries(CATEGORY_LABELS).filter(([k]) =>
    type === 'income' ? k === 'pendapatan' || k === 'lainnya' : k !== 'pendapatan'
  );

  useEffect(() => {
    if (type === 'income') setCategory('pendapatan');
    else if (category === 'pendapatan') setCategory('makan_minum');
  }, [type]);

  const handleSubmit = () => {
    if (!description || !amount || !date) return;
    onSave({ type, date, description, amount: Number(amount), category, note });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" style={{ background: 'rgba(44,32,24,0.35)', backdropFilter: 'blur(4px)' }}>
      <div className="card w-full max-w-md mx-4 mb-0 sm:mb-4 p-6" style={{ borderRadius: '20px 20px 16px 16px' }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-xl" style={{ color: 'var(--bark)' }}>
            {transaction ? 'Edit Transaksi' : 'Transaksi Baru'}
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} style={{ color: 'var(--bark-light)' }} />
          </button>
        </div>

        {/* Type toggle */}
        <div className="flex gap-2 mb-4 p-1 rounded-xl" style={{ background: 'var(--cream)' }}>
          {(['expense', 'income'] as TransactionType[]).map(t => (
            <button
              key={t}
              onClick={() => setType(t)}
              className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
              style={type === t
                ? { background: t === 'expense' ? 'var(--rose)' : 'var(--moss)', color: 'white' }
                : { color: 'var(--bark-light)' }
              }
            >
              {t === 'expense' ? '↑ Pengeluaran' : '↓ Pemasukan'}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--bark-light)' }}>Tanggal</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--bark-light)' }}>Keterangan</label>
            <input type="text" placeholder="Beli mie ayam, dll..." value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--bark-light)' }}>Jumlah (Rp)</label>
            <input type="number" placeholder="0" value={amount} onChange={e => setAmount(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--bark-light)' }}>Kategori</label>
            <select value={category} onChange={e => setCategory(e.target.value as Category)}>
              {categories.map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--bark-light)' }}>Catatan (opsional)</label>
            <textarea placeholder="Detail tambahan..." value={note} onChange={e => setNote(e.target.value)} rows={2} style={{ resize: 'none' }} />
          </div>
        </div>

        <div className="flex gap-2 mt-5">
          <button className="btn-ghost flex-1" onClick={onClose}>Batal</button>
          <button className="btn-primary flex-1" onClick={handleSubmit}
            style={type === 'income' ? { background: 'var(--moss)' } : {}}>
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}
