// =====================================================
// helpers.js - Fungsi utilitas murni (pure functions)
// =====================================================

export const generateId = () =>
  `brew-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/** Rasio kopi : air, contoh 1:15.5 */
export const hitungRasio = (dosis, air) =>
  dosis > 0 ? `1:${(air / dosis).toFixed(1)}` : '-';

/** "2025-01-31" -> "31 Jan 2025" */
export const formatTanggal = (isoDate) => {
  if (!isoDate) return '-';
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/** 4 -> "★★★★☆" */
export const bintang = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

/** Ambil nilai form jadi object bersih (destructuring + konversi tipe) */
export const parseFormData = (form) => {
  const raw = Object.fromEntries(new FormData(form).entries());
  const { namaBiji = '', asal = '', metode = '', barista = '', tanggal = '', catatan = '' } = raw;
  return {
    namaBiji: namaBiji.trim(),
    asal,
    metode,
    barista: barista.trim(),
    tanggal,
    catatan: catatan.trim(),
    dosis: Number(raw.dosis),
    air: Number(raw.air),
    suhu: Number(raw.suhu),
    rating: Number(raw.rating),
  };
};

/** Validasi dasar. Mengembalikan object { namaField: pesanError } */
export const validateBrew = (data) => {
  const errors = {};
  const { namaBiji, asal, metode, barista, tanggal, dosis, air, suhu, rating } = data;

  if (!namaBiji) errors.namaBiji = 'Nama biji kopi wajib diisi.';
  else if (namaBiji.length < 3) errors.namaBiji = 'Minimal 3 karakter.';

  if (!asal) errors.asal = 'Pilih asal kopi.';
  if (!metode) errors.metode = 'Pilih metode seduh.';

  if (!barista) errors.barista = 'Nama barista wajib diisi.';

  if (!tanggal) errors.tanggal = 'Tanggal wajib diisi.';

  if (!Number.isFinite(dosis) || dosis < 5 || dosis > 100)
    errors.dosis = 'Dosis kopi harus 5 - 100 gram.';

  if (!Number.isFinite(air) || air < 50 || air > 1500)
    errors.air = 'Volume air harus 50 - 1500 ml.';

  if (!Number.isFinite(suhu) || suhu < 60 || suhu > 100)
    errors.suhu = 'Suhu air harus 60 - 100 °C.';

  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    errors.rating = 'Rating harus 1 - 5.';

  return errors;
};
