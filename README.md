# ☕ Jurnal Seduh

**Mini Project 1 – Back End (TPM)** · PT Kreativa Inovasi

Jurnal Seduh adalah prototype aplikasi web untuk **mencatat resep dan hasil seduhan kopi**: biji, asal, metode, dosis, volume air, suhu, rating, sampai catatan rasa. Cocok untuk barista maupun penikmat kopi rumahan yang ingin menemukan resep terbaiknya.

## Tema & Keunikan

Tema "jurnal seduh kopi" jarang dipakai dibanding inventaris atau to-do list. Aplikasi ini juga punya fitur khas kopi: **rasio kopi:air otomatis**, **statistik metode favorit**, dan **rating bintang**.

## Fitur

| Kebutuhan Tugas | Implementasi |
|---|---|
| Form dengan berbagai tipe input | text, number, select, date, textarea, checkbox, plus label dan pesan error per field |
| Validasi dasar | `validateBrew()` di `helpers.js` (wajib isi, panjang minimal, rentang angka) |
| Daftar data dinamis | `render.js` memakai `createElement`, `textContent`, `append`; **tanpa `innerHTML`** (aman dari DOM-based XSS) |
| Tambah, Edit, Hapus (in-memory) | `addBrew`, `updateBrew`, `deleteBrew` di `state.js` (array of objects) |
| JS modern | arrow function, template literal, destructuring, spread, rest |
| Array methods | `push`, `map`, `filter`, `find`, `findIndex`, `forEach`, `reduce`, `some`, `sort` |
| ES Modules | `import` / `export` di semua file `src/` |
| Pemisahan peran | `state.js` = data, `render.js` = tampilan, `app.js` = event handler |
| Async/Await | `asyncSim.js`: `delay()` (Promise + `setTimeout`), `fetchBrews()`, `simulateSave()` |
| try...catch | `app.js`: centang "Simulasikan error server" untuk melihat penanganan error |
| Bonus | Pencarian, urutkan, dashboard statistik, toast, loading spinner, responsive |

## Struktur Folder

```
TPM_BE_MiniProject1_Dhiyaa Luthfi Aqillah_LA75/
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── data/
│   │   └── state.js        # data manager (in-memory CRUD)
│   ├── utils/
│   │   ├── helpers.js      # validasi, format, parsing form
│   │   └── asyncSim.js     # simulasi async/await
│   ├── ui/
│   │   └── render.js       # manipulasi DOM
│   └── app.js              # entry point & event handler
├── .gitignore
├── package.json
└── README.md
```

## Cara Menjalankan

ES Modules **tidak bisa** dijalankan dengan membuka `index.html` langsung (`file://`). Gunakan Local Static Server:

**Opsi 1 – Live Server (VS Code)**
1. Buka folder proyek di VS Code
2. Install ekstensi **Live Server** (Ritwick Dey)
3. Klik kanan `index.html` → **Open with Live Server**

**Opsi 2 – Terminal**
```bash
npx serve .
# atau
python -m http.server 8000
```
Lalu buka alamat yang tampil (mis. `http://localhost:8000`).

## Cara Pakai

1. Tunggu data awal selesai dimuat (simulasi delay 1,2 detik).
2. Isi form lalu klik **Simpan Seduhan**.
3. Klik **Edit** pada kartu untuk mengubah, atau **Hapus** untuk menghapus.
4. Gunakan kolom cari dan urutan untuk menyaring koleksi.
5. Centang **Simulasikan error server** lalu simpan untuk melihat alur `catch`.

> Data disimpan **in-memory**, jadi akan kembali ke data awal saat halaman di-refresh. Database dipelajari di Week 2.

## Teknologi

HTML5 · CSS3 · Vanilla JavaScript (ES2020+, ES Modules)

## Author

- Nama: Dhiyaa Luthfi Aqillah
- Kelas: LA75
