// =====================================================
// state.js - Data manager (in-memory)
// Hanya mengurus data. TIDAK menyentuh DOM.
// =====================================================
import { generateId } from '../utils/helpers.js';

let brews = [];

/** Ambil salinan seluruh data (hindari mutasi dari luar) */
export const getBrews = () => [...brews];

/** Ganti seluruh data (dipakai saat load awal) */
export const setBrews = (items) => {
  brews = [...items];
};

/** Tambah seduhan baru */
export const addBrew = (data) => {
  const newBrew = { id: generateId(), createdAt: Date.now(), ...data };
  brews.push(newBrew);
  return newBrew;
};

/** Cari satu seduhan berdasarkan id */
export const getBrewById = (id) => brews.find((b) => b.id === id);

/** Edit seduhan; mengembalikan data baru atau null bila tidak ditemukan */
export const updateBrew = (id, changes) => {
  const index = brews.findIndex((b) => b.id === id);
  if (index === -1) return null;
  brews[index] = { ...brews[index], ...changes };
  return brews[index];
};

/** Hapus seduhan */
export const deleteBrew = (id) => {
  const before = brews.length;
  brews = brews.filter((b) => b.id !== id);
  return brews.length < before;
};

/** Filter berdasarkan kata kunci (nama biji / asal / metode) */
export const searchBrews = (keyword) => {
  const q = keyword.trim().toLowerCase();
  if (!q) return getBrews();
  return brews.filter(({ namaBiji, asal, metode }) =>
    [namaBiji, asal, metode].some((field) => field.toLowerCase().includes(q))
  );
};

/** Urutkan salinan data */
export const sortBrews = (items, mode) => {
  const sorted = [...items];
  switch (mode) {
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'nama':
      return sorted.sort((a, b) => a.namaBiji.localeCompare(b.namaBiji));
    default: // terbaru
      return sorted.sort((a, b) => b.createdAt - a.createdAt);
  }
};

/** Statistik ringkas untuk dashboard */
export const getStats = () => {
  const total = brews.length;
  if (total === 0) return { total: 0, avgRating: 0, favMetode: '-' };

  const avgRating = brews.reduce((sum, { rating }) => sum + rating, 0) / total;

  const counter = brews.reduce((acc, { metode }) => {
    acc[metode] = (acc[metode] || 0) + 1;
    return acc;
  }, {});
  const [favMetode] = Object.entries(counter).sort((a, b) => b[1] - a[1])[0];

  return { total, avgRating, favMetode };
};
