import { Transaction, CATEGORY_LABELS } from './types';
import { formatDate } from './format';
import * as XLSX from 'xlsx';

export function exportToExcel(transactions: Transaction[]) {
  const rows = transactions
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(t => ({
      Tanggal: formatDate(t.date),
      Keterangan: t.description,
      Jenis: t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
      Kategori: CATEGORY_LABELS[t.category],
      Jumlah: t.type === 'income' ? t.amount : -t.amount,
      Catatan: t.note ?? '',
    }));

  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = [{ wch: 20 }, { wch: 30 }, { wch: 14 }, { wch: 20 }, { wch: 14 }, { wch: 30 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Dompetku');
  XLSX.writeFile(wb, `dompetku_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
