// =====================================================
// asyncSim.js - Simulasi operasi asynchronous
// Meniru delay jaringan / database dengan Promise + setTimeout
// =====================================================

/** Promise yang selesai setelah `ms` milidetik */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SEED_DATA = [
  {
    id: 'seed-1',
    createdAt: Date.now() - 3000,
    namaBiji: 'Gayo Wine Process',
    asal: 'Aceh Gayo',
    metode: 'V60',
    barista: 'Raka',
    tanggal: '2025-01-10',
    dosis: 15,
    air: 240,
    suhu: 92,
    rating: 5,
    catatan: 'Aroma buah merah, acidity bersih, after taste manis.',
  },
  {
    id: 'seed-2',
    createdAt: Date.now() - 2000,
    namaBiji: 'Java Preanger',
    asal: 'Jawa Barat',
    metode: 'French Press',
    barista: 'Sinta',
    tanggal: '2025-01-12',
    dosis: 30,
    air: 450,
    suhu: 94,
    rating: 4,
    catatan: 'Body tebal, cokelat dan karamel. Seduh 4 menit.',
  },
  {
    id: 'seed-3',
    createdAt: Date.now() - 1000,
    namaBiji: 'Kintamani Natural',
    asal: 'Bali Kintamani',
    metode: 'Aeropress',
    barista: 'Raka',
    tanggal: '2025-01-15',
    dosis: 17,
    air: 250,
    suhu: 88,
    rating: 4,
    catatan: 'Floral dengan sentuhan jeruk. Coba giling lebih halus.',
  },
];

/** Simulasi memuat data awal dari "server" (delay 1,2 detik) */
export const fetchBrews = async () => {
  await delay(1200);
  return SEED_DATA.map((item) => ({ ...item }));
};

/**
 * Simulasi menyimpan data (tambah / edit / hapus) selama 700 ms.
 * Jika `forceError` true, Promise ditolak untuk mendemokan try...catch.
 */
export const simulateSave = async (action, { forceError = false } = {}) => {
  await delay(700);
  if (forceError) {
    throw new Error(`Gagal ${action} data: server tidak merespons (simulasi).`);
  }
  return { ok: true, action };
};
