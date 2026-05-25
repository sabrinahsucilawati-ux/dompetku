import { Transaction } from './types';

export const SEED_TRANSACTIONS: Transaction[] = [
  // 20 Mei
  { id: '1', date: '2026-05-20', description: 'Modal dari mamski', amount: 450000, type: 'income', category: 'pendapatan' },
  { id: '2', date: '2026-05-20', description: 'Belanja Niceso', amount: 80000, type: 'expense', category: 'kebutuhan_kost', note: 'Sendal jepit, storage box, sisir, travel bottle kit, trash bag, iketan rambut, sikat gigi' },
  { id: '3', date: '2026-05-20', description: 'Bensin + traktir Aji', amount: 20000, type: 'expense', category: 'transport', note: 'Bensin 10k + ayam cabe ijo 10k' },
  { id: '4', date: '2026-05-20', description: 'Jajan es krim + susu', amount: 10000, type: 'expense', category: 'makan_minum' },
  { id: '5', date: '2026-05-20', description: 'Kosmetik + parkir', amount: 63000, type: 'expense', category: 'kecantikan', note: 'Blush on Purbasari 17k · lip mate OMG 21.5k · foundi OMG 20.5k · parkir 4k' },
  { id: '6', date: '2026-05-20', description: 'Makan di Ciomas', amount: 11500, type: 'expense', category: 'makan_minum', note: 'Mie 5.5k + seblak (ganti ke teh) 6k' },
  { id: '7', date: '2026-05-20', description: 'Belanja online', amount: 74754, type: 'expense', category: 'kebutuhan_kost', note: 'Panci listrik 53.199 + payung 21.555' },
  // 22 Mei
  { id: '8', date: '2026-05-22', description: 'Jus buat Aji', amount: 21000, type: 'expense', category: 'makan_minum', note: 'Traktir, balas jasa anter pindahan' },
  { id: '9', date: '2026-05-22', description: 'Terminal listrik + parkir', amount: 23000, type: 'expense', category: 'kebutuhan_kost', note: 'Terminal 21k + parkir 2k' },
  { id: '10', date: '2026-05-22', description: 'Batagor + minum', amount: 7000, type: 'expense', category: 'makan_minum' },
  { id: '11', date: '2026-05-22', description: 'Cetak kertas belajar ujian', amount: 3000, type: 'expense', category: 'modal_kerja' },
  { id: '12', date: '2026-05-22', description: 'Parkir kampus', amount: 2000, type: 'expense', category: 'transport' },
  { id: '13', date: '2026-05-22', description: 'Cafe — self reward', amount: 60000, type: 'expense', category: 'hiburan', note: 'Nasi telor cakalang 28k + susu almond 30k + parkir 2k' },
  { id: '14', date: '2026-05-22', description: 'Kebutuhan kost', amount: 39000, type: 'expense', category: 'kebutuhan_kost', note: 'Air 6k + telur 10k + royko 2k + minyak goreng 21k' },
  // 23 Mei
  { id: '15', date: '2026-05-23', description: 'Tisu 1 roll', amount: 3000, type: 'expense', category: 'kebutuhan_kost' },
  { id: '16', date: '2026-05-23', description: '2 tepung bakwan', amount: 5000, type: 'expense', category: 'makan_minum' },
  { id: '17', date: '2026-05-23', description: 'Odol Ciptadent', amount: 6200, type: 'expense', category: 'kebutuhan_kost' },
  { id: '18', date: '2026-05-23', description: '4 mie instan', amount: 13850, type: 'expense', category: 'makan_minum' },
  { id: '19', date: '2026-05-23', description: 'Sabun cuci muka Papaya', amount: 9000, type: 'expense', category: 'kebutuhan_kost' },
  { id: '20', date: '2026-05-23', description: 'Bahan masak', amount: 17000, type: 'expense', category: 'makan_minum', note: 'Kol 3k + cabe 9k + bawang putih 5k' },
  // 24 Mei
  { id: '21', date: '2026-05-24', description: 'Pendapatan', amount: 150000, type: 'income', category: 'pendapatan' },
  { id: '22', date: '2026-05-24', description: 'Kuota internet', amount: 11500, type: 'expense', category: 'modal_kerja' },
  { id: '23', date: '2026-05-24', description: 'Kopi', amount: 11000, type: 'expense', category: 'modal_kerja' },
  { id: '24', date: '2026-05-24', description: 'Capcut', amount: 7000, type: 'expense', category: 'modal_kerja' },
  // 25 Mei
  { id: '25', date: '2026-05-25', description: 'Cetak hadiah sempro + parkir', amount: 5500, type: 'expense', category: 'lainnya', note: 'Cetak 3.5k + parkir 2k' },
  { id: '26', date: '2026-05-25', description: 'Belanja hadiah awal (Grand)', amount: 33000, type: 'expense', category: 'lainnya' },
  { id: '27', date: '2026-05-25', description: 'Kopi traktir Aji', amount: 11000, type: 'expense', category: 'makan_minum', note: 'Balas jasa anter baju' },
];
