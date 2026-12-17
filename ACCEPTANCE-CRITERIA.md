# ACCEPTANCE CRITERIA (`ACCEPTANCE-CRITERIA.md`)

**Proyek:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan (Versi PRD + UX Skill)  
**Dokumen Induk:** [`README.md`](README.md) (Bab 9 — *Acceptance Criterias*)  
**Hasil Pengujian:** [`docs/ACCEPTANCE_TEST.md`](docs/ACCEPTANCE_TEST.md)  
**Penjaga Aturan Bisnis:** `js/utils/validator.js`

Dokumen ini menjabarkan spesifikasi formal kriteria penerimaan (`AC-01` s/d `AC-07`) beserta kriteria UX tambahan (`UX-01` s/d `UX-02`), skenario **Given–When–Then**, dan kondisi batas (*boundary state*).

---

## 1. Matriks Kriteria Penerimaan Fungsional (`AC-01` – `AC-07`)

### AC-01 — Multi-Select & Kalkulasi Total Real-Time
- **Referensi PRD:** `UN-02`, `FR-01`, `FR-02`
- **Given:** Mahasiswa berada pada halaman daftar tagihan yang memuat 4 item aktif (`sisaKekurangan > Rp 0`).
- **When:** Pengguna mencentang lebih dari satu tagihan (contoh: `SPP Semester 7 - UTS` Rp 2.250.000 dan `DPP (Dana Pengembangan Pendidikan) - Angsuran 4` Rp 3.000.000).
- **Then:** Panel ringkasan bawah (`summaryDrawer.js`) langsung menampilkan **2 Tagihan**, rincian subtotal per kategori dana (`SPP`, `DPP`), dan total **Rp 5.250.000** secara *real-time* tanpa *page reload*.

### AC-02 — Proteksi Nominal Terkunci (Read-Only)
- **Referensi PRD:** `UN-01`, `FR-03`, `UI-01`
- **Given:** Daftar tagihan aktif telah dimuat di *desktop* maupun *mobile*.
- **When:** Pengguna mencoba mengklik, menyorot, mengetik, atau menghapus angka pada kolom nominal `Sisa Kekurangan`.
- **Then:** Kolom nominal tidak menerima interaksi karena menggunakan `<input type="text" disabled readonly tabindex="-1">` dengan gaya `.locked-nominal-field` (`pointer-events: none`, `user-select: none`, `cursor: not-allowed`, dan `tabular-nums`). Penjelasan proteksi nominal ditampilkan satu kali pada banner keamanan di `studentTrustCard.js` (tanpa pengulangan ikon gembok di setiap baris).

### AC-03 — Pengecualian Tagihan Lunas (Rp 0)
- **Referensi PRD:** `UN-04`, `FR-04`, `UI-02`
- **Given:** Terdapat 4 item riwayat dengan `sisaKekurangan === 0` (`BILL-20252-SPP`, `BILL-20252-HER`, `BILL-20251-SPP`, `BILL-20251-PRK`).
- **When:** Daftar tagihan dirender atau pengguna mengklik baris tagihan lunas tersebut.
- **Then:** Baris tidak merender `<input type="checkbox">`, dikelompokkan dalam bagian *Riwayat Tagihan Lunas*, diredupkan (`bill-row-paid` / `opacity-75`), berlabel **LUNAS** hijau, dan `canSelectBill()` menolak pemilihan item bernilai Rp 0.

### AC-04 — Validasi Identitas & Rincian pada Modal Konfirmasi Akhir
- **Referensi PRD:** `UN-03`, `FR-05`, `UI-04`
- **Given:** Minimal satu tagihan aktif dipilih dan pengguna menekan tombol **Lanjut Konfirmasi**.
- **When:** Modal konfirmasi (`#confirmation-dialog-box`) terbuka.
- **Then:** Identitas mahasiswa (**Nama: Riki Pratama**, **NIM: 202310370311001**, **Program Studi: Informatika — Fakultas Teknik**) tampil tebal di kartu paling atas sebelum daftar item tagihan, total nominal transfer, dan kotak centang pernyataan validasi.

### AC-05 — Konsistensi & Keutuhan Label Jenis Biaya
- **Referensi PRD:** `UN-03`, `UI-05`
- **Given:** Tagihan memuat label jenis biaya panjang atau kode spesifik seperti `UTS`, `UAS`, `DPP`, dan `HER`.
- **When:** Data ditampilkan pada tabel *desktop*, kartu *mobile*, *floating summary drawer*, modal konfirmasi, maupun tiket validasi bank.
- **Then:** Seluruh label ditampilkan utuh menggunakan `whitespace-normal break-words` tanpa pemotongan (`truncate`, `line-clamp-*`, atau `text-overflow: ellipsis`).

### AC-06 — Panel Ringkasan Mengambang Saat Scroll
- **Referensi PRD:** `UI-03`
- **Given:** Minimal satu tagihan aktif telah dicentang dan halaman daftar tagihan digulir ke bawah.
- **When:** Pengguna men-*scroll* melewati bagian atas halaman.
- **Then:** Komponen `.sticky-checkout-drawer` (`position: fixed; bottom: 0; z-index: 40`) tetap mengambang di bagian bawah *viewport* sehingga jumlah item, rincian kategori, total pembayaran, dan tombol **Lanjut Konfirmasi** selalu terlihat.

### AC-07 — Penguncian Tombol Aksi pada Boundary State
- **Referensi PRD:** `FR-01`, `FR-05`, `UI-04`
- **Given:** Sistem berada pada kondisi batas (*boundary state*):
  1. **0 item dipilih (`selectedBillIds.size === 0`):** Fungsi `canProceedToConfirmation()` mengembalikan `false`. *Floating drawer* disembunyikan (`aria-hidden="true"` / tidak dirender) dan tombol **Lanjut Konfirmasi** diberi atribut `disabled` saat drawer ditutup kembali.
  2. **Modal terbuka, identitas belum dicentang (`isIdentityVerified === false`):** Fungsi `canConfirmBankRedirect()` mengembalikan `false`, sehingga tombol **Lanjut ke Portal Bank** tetap `disabled` hingga `#modal-verify-identity-checkbox` dicentang.

---

## 2. Kriteria Kualitas UX & Aksesibilitas (`UX-01` – `UX-02`)

### UX-01 — Adaptive Mobile Layout
- **Given:** Halaman dibuka pada lebar layar ponsel (`< 768px`, diuji pada `375px`).
- **Then:** Tabel *desktop* disembunyikan dan tampilan beralih ke kartu vertikal ramah sentuhan (`.mobile-cards-wrapper`) tanpa *horizontal scroll* pada daftar tagihan.

### UX-02 — Aksesibilitas Keyboard, Screen Reader & Isolasi Scroll Modal
- **Given:** Pengguna berinteraksi menggunakan *keyboard* atau pembaca layar (*screen reader*).
- **Then:**
  - Perubahan total pada `summaryDrawer.js` menggunakan `aria-live="polite"`.
  - `#sr-live-announcer` mengumumkan perubahan pemilihan tagihan dan status modal.
  - Tombol `Escape` menutup modal dan mengembalikan fokus ke tombol pemicu.
  - Navigasi `Tab` / `Shift + Tab` terkunci di dalam `#confirmation-dialog-box` (*focus trap*).
  - Guliran layar belakang dikunci (`document.body.style.overflow = 'hidden'` + `overscroll-contain`) selama modal aktif.

---

## 3. Batas Ruang Lingkup (Out of Scope)
Setelah tombol **Lanjut ke Portal Bank** diklik pada kondisi valid, sistem menampilkan **Tiket Pembayaran Siap Diteruskan ke Bank Mitra UMM** (lengkap dengan kode referensi `UMM-KHS-XXXX-XXXX` dan tombol salin) sebagai batas akhir aplikasi Info KHS. Proses otorisasi saldo, PIN, dan transfer tetap berada di aplikasi bank mitra.