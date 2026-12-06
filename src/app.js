// =====================================================
// app.js - Entry point: menghubungkan data (state) dan tampilan (render)
// =====================================================
import {
  setBrews, addBrew, updateBrew, deleteBrew,
  getBrewById, searchBrews, sortBrews, getStats,
} from './data/state.js';
import { parseFormData, validateBrew } from './utils/helpers.js';
import { fetchBrews, simulateSave } from './utils/asyncSim.js';
import {
  renderBrewList, renderStats, showErrors, fillForm,
  setFormMode, resetForm, setLoading, showToast,
} from './ui/render.js';

const form = document.querySelector('#brew-form');
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const forceErrorBox = document.querySelector('#force-error');

// ---------- Refresh tampilan dari state ----------
const refresh = () => {
  const filtered = searchBrews(searchInput.value);
  const sorted = sortBrews(filtered, sortSelect.value);
  renderBrewList(sorted, { onEdit: handleEdit, onDelete: handleDelete });
  renderStats(getStats());
};

// ---------- Handler: Tambah / Edit ----------
const handleSubmit = async (event) => {
  event.preventDefault();

  const data = parseFormData(form);
  const errors = validateBrew(data);
  if (Object.keys(errors).length > 0) {
    showErrors(errors);
    return;
  }

  const editId = document.querySelector('#editId').value;
  const action = editId ? 'mengubah' : 'menyimpan';

  try {
    setLoading(true, `Sedang ${action} seduhan...`);
    await simulateSave(action, { forceError: forceErrorBox.checked });

    if (editId) {
      updateBrew(editId, data);
      showToast('Seduhan berhasil diperbarui ☕');
    } else {
      addBrew(data);
      showToast('Seduhan baru tersimpan ☕');
    }
    resetForm();
    refresh();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    setLoading(false);
  }
};

// ---------- Handler: Edit (isi form) ----------
function handleEdit(id) {
  const brew = getBrewById(id);
  if (!brew) return;
  const { id: brewId, createdAt, ...fields } = brew; // destructuring + rest
  fillForm({ ...fields, editId: brewId });
  setFormMode(true);
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- Handler: Hapus ----------
async function handleDelete(id) {
  const brew = getBrewById(id);
  if (!brew) return;
  if (!window.confirm(`Hapus catatan "${brew.namaBiji}"?`)) return;

  try {
    setLoading(true, 'Menghapus seduhan...');
    await simulateSave('menghapus', { forceError: forceErrorBox.checked });
    deleteBrew(id);
    showToast('Catatan dihapus.');
    refresh();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    setLoading(false);
  }
}

// ---------- Inisialisasi ----------
const init = async () => {
  resetForm();
  try {
    setLoading(true, 'Menyiapkan jurnal seduh...');
    const data = await fetchBrews();
    setBrews(data);
  } catch (error) {
    showToast('Gagal memuat data awal.', 'error');
  } finally {
    setLoading(false);
  }
  refresh();
};

form.addEventListener('submit', handleSubmit);
document.querySelector('#btn-cancel').addEventListener('click', resetForm);
searchInput.addEventListener('input', refresh);
sortSelect.addEventListener('change', refresh);

init();
