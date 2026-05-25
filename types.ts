export type TransactionType = 'income' | 'expense';

export type Category =
  | 'kebutuhan_kost'
  | 'makan_minum'
  | 'transport'
  | 'kecantikan'
  | 'modal_kerja'
  | 'hiburan'
  | 'pendapatan'
  | 'lainnya';

export const CATEGORY_LABELS: Record<Category, string> = {
  kebutuhan_kost: '🏠 Kebutuhan Kost',
  makan_minum: '🍜 Makan & Minum',
  transport: '🚗 Transport',
  kecantikan: '💄 Kecantikan',
  modal_kerja: '💼 Modal Kerja',
  hiburan: '🎉 Hiburan',
  pendapatan: '💰 Pendapatan',
  lainnya: '📦 Lainnya',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  kebutuhan_kost: '#1D9E75',
  makan_minum: '#639922',
  transport: '#BA7517',
  kecantikan: '#D4537E',
  modal_kerja: '#7F77DD',
  hiburan: '#E09A3A',
  pendapatan: '#2C7A4B',
  lainnya: '#888888',
};

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
  note?: string;
}
