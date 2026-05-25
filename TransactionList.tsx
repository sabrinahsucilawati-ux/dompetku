'use client';
import { Transaction, CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/types';
import { formatRp, formatDate, groupByDate } from '@/lib/format';
import { Pencil, Trash2, TrendingDown, TrendingUp } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onEdit: (t: Transaction) => void;
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onEdit, onDelete }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="card p-10 text-center">
        <div className="font-serif text-3xl mb-2" style={{ color: 'var(--sand)' }}>✦</div>
        <p style={{ color: 'var(--bark-light)', fontSize: 14 }}>Belum ada transaksi</p>
      </div>
    );
  }

  const groups = groupByDate(transactions);

  return (
    <div className="flex flex-col gap-4">
      {groups.map(([date, items]) => {
        const dayIncome = items.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const dayExpense = items.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        return (
          <div key={date} className="card overflow-hidden">
            {/* Date header */}
            <div className="px-5 py-3 flex items-center justify-between" style={{ background: 'var(--cream)', borderBottom: '1px solid var(--cream-dark)' }}>
              <span className="font-medium text-sm" style={{ color: 'var(--bark)' }}>{formatDate(date)}</span>
              <div className="flex gap-3 text-xs font-medium">
                {dayIncome > 0 && <span style={{ color: 'var(--moss)' }}>+{formatRp(dayIncome)}</span>}
                {dayExpense > 0 && <span style={{ color: 'var(--rose)' }}>-{formatRp(dayExpense)}</span>}
              </div>
            </div>
            {/* Items */}
            <div>
              {(items as Transaction[]).map((t, i) => (
                <div key={t.id}
                  className="px-5 py-3 flex items-start gap-3 group transition-colors hover:bg-orange-50"
                  style={{ borderBottom: i < items.length - 1 ? '1px solid var(--cream-dark)' : 'none' }}
                >
                  {/* Icon */}
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: t.type === 'income' ? 'var(--moss-light)' : 'var(--rose-light)' }}>
                    {t.type === 'income'
                      ? <TrendingUp size={14} style={{ color: 'var(--moss)' }} />
                      : <TrendingDown size={14} style={{ color: 'var(--rose)' }} />
                    }
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--bark)' }}>{t.description}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="tag tag-cat text-xs" style={{ background: `${CATEGORY_COLORS[t.category]}18`, color: CATEGORY_COLORS[t.category] }}>
                        {CATEGORY_LABELS[t.category]}
                      </span>
                      {t.note && <span className="text-xs truncate max-w-xs" style={{ color: 'var(--bark-light)' }}>{t.note}</span>}
                    </div>
                  </div>
                  {/* Amount + actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-sm font-semibold"
                      style={{ color: t.type === 'income' ? 'var(--moss)' : 'var(--rose)' }}>
                      {t.type === 'income' ? '+' : '-'}{formatRp(t.amount)}
                    </span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onEdit(t)} className="p-1 rounded hover:bg-gray-200 transition-colors">
                        <Pencil size={13} style={{ color: 'var(--bark-light)' }} />
                      </button>
                      <button onClick={() => onDelete(t.id)} className="p-1 rounded hover:bg-red-100 transition-colors">
                        <Trash2 size={13} style={{ color: 'var(--rose)' }} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
