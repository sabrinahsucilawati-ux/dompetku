'use client';
import { Transaction, CATEGORY_LABELS, CATEGORY_COLORS, Category } from '@/lib/types';
import { formatRp } from '@/lib/format';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface Props {
  transactions: Transaction[];
}

export default function Stats({ transactions }: Props) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);

  // Category breakdown
  const catMap: Partial<Record<Category, number>> = {};
  for (const t of expenses) {
    catMap[t.category] = (catMap[t.category] ?? 0) + t.amount;
  }
  const catData = Object.entries(catMap)
    .map(([k, v]) => ({ name: CATEGORY_LABELS[k as Category], value: v as number, color: CATEGORY_COLORS[k as Category] }))
    .sort((a, b) => b.value - a.value);

  // Daily spending
  const dayMap: Record<string, number> = {};
  for (const t of expenses) {
    dayMap[t.date] = (dayMap[t.date] ?? 0) + t.amount;
  }
  const dayData = Object.entries(dayMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, val]) => ({
      date: new Date(date + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      pengeluaran: val,
    }));

  if (transactions.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Daily bar chart */}
      <div className="card p-5">
        <h3 className="font-medium text-sm mb-4" style={{ color: 'var(--bark)' }}>Pengeluaran per Hari</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={dayData} barSize={28}>
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--bark-light)' }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(v: any) => [formatRp(Number(v)), 'Pengeluaran']}
              contentStyle={{ borderRadius: 10, border: '1px solid var(--cream-dark)', fontSize: 13 }}
            />
            <Bar dataKey="pengeluaran" fill="var(--bark-mid)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category pie */}
      <div className="card p-5">
        <h3 className="font-medium text-sm mb-4" style={{ color: 'var(--bark)' }}>Breakdown Kategori</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={catData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
              {catData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <Tooltip formatter={(v: any) => [formatRp(Number(v))]} contentStyle={{ borderRadius: 10, border: '1px solid var(--cream-dark)', fontSize: 12 }} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>

        {/* Category list */}
        <div className="flex flex-col gap-2 mt-3">
          {catData.map(c => (
            <div key={c.name} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
              <span className="flex-1 text-xs" style={{ color: 'var(--bark-mid)' }}>{c.name}</span>
              <span className="text-xs font-medium" style={{ color: 'var(--bark)' }}>{formatRp(c.value)}</span>
              <span className="text-xs w-10 text-right" style={{ color: 'var(--bark-light)' }}>
                {totalExpense ? Math.round(c.value / totalExpense * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
