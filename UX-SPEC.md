# UX SPECIFICATION (`UX-SPEC.md`)

**Proyek:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan (Versi PRD + UX Skill)  
**Dokumen Terkait:** [`README.md`](README.md) (PRD Bab 1–8), [`skills/ux-skill.md`](skills/ux-skill.md) (7 Pilar UX Engineering), [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md), [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md), [`ACCEPTANCE-CRITERIA.md`](ACCEPTANCE-CRITERIA.md)

Dokumen ini mendefinisikan strategi pengalaman pengguna (*user experience*), arsitektur informasi, alur transaksi *end-to-end*, mekanisme penurunan kecemasan finansial, serta adaptasi lintas perangkat pada antarmuka pembayaran Info KHS UMM.

---

## 1. Tujuan UX, Persona & Kebutuhan Pengguna

### 1.1 Masalah yang Diselesaikan
Alur pembayaran lama pada Info KHS memicu kecemasan (*user anxiety*) dan kelelahan pengguna akibat pola *scroll & reload loop*, kolom nominal yang bebas diedit manual (rawan salah ketik), ambiguitas label jenis biaya, serta tidak adanya konfirmasi identitas mahasiswa sebelum dialihkan ke portal bank.

### 1.2 Target Persona
- **Riki (21 Tahun, Mahasiswa Aktif — Semester 7):** Mewakili mahasiswa UMM lintas fakultas yang melunasi tagihan SPP/DPP secara mandiri. Menginginkan proses cepat dan akurat, namun sangat berhati-hati serta selalu mengecek ulang nama, NIM, dan rincian tagihan sebelum transfer.

### 1.3 Sasaran Pengalaman Pengguna
1. Menurunkan tingkat kecemasan (*User Anxiety*) selama memilih hingga memvalidasi tagihan.
2. Mempercepat *time-to-task* dengan menggabungkan seleksi banyak item tanpa *page reload*.
3. Menekan potensi *human error* input nominal hingga **0%** melalui penguncian data (*read-only*).

### 1.4 Pemetaan User Needs ke Solusi UX
| ID | Kebutuhan Pengguna | Wujud Solusi UX pada Prototipe |
| :--- | :--- | :--- |
| **UN-01** | Kepastian nominal valid tanpa ketik manual | Input nominal terkunci (`disabled`, `readonly`, `tabindex="-1"`) + banner jaminan keamanan tunggal di `studentTrustCard.js` |
| **UN-02** | Pilih beberapa tagihan sekaligus tanpa *reload* | *Checkbox multi-select*, tombol **Pilih Semua Aktif**, dan kalkulasi *real-time* di *floating drawer* (`summaryDrawer.js`) |
| **UN-03** | Nama tagihan utuh & validasi identitas | Teks penuh (`whitespace-normal break-words`) di semua tampilan + modal validasi identitas dua lapis (`confirmModal.js`) |
| **UN-04** | Pembeda jelas antara tagihan aktif & lunas | Pengelompokan terpisah (*Tagihan Aktif* vs *Riwayat Tagihan Lunas*), peredupan baris (*dimmed*), dan *badge* hijau **LUNAS** |

---

## 2. Arsitektur Informasi & Hierarki Halaman

Antarmuka disusun dari atas ke bawah mengikuti urutan pengambilan keputusan mahasiswa (*orientasi → seleksi → tinjauan → validasi*):

1. **Top Portal Navbar (`navbarHeader.js`):** Identitas institusi (**INFO KHS — Portal Akademik**), indikator status **Biro Keuangan Terhubung**, serta profil singkat pengguna (`Riki Pratama` / `202310370311001`).
2. **Tiket Kesiapan Portal Bank (`bank-ticket-root`, kondisional):** Hanya muncul setelah validasi akhir berhasil dan otomatis berada di posisi paling atas agar langsung terlihat sebagai bukti kesiapan transfer.
3. **Kartu Identitas & Ringkasan Finansial (`studentTrustCard.js`):**
   - Badge **Identitas Pembayar Terverifikasi** beserta Nama, NIM, dan Program Studi (`Informatika — Fakultas Teknik`).
   - 3 metrik ringkas: **Total Sisa Kewajiban** (`Rp 7.800.000`), **Tagihan Aktif** (`4 Item`), dan **Riwayat Lunas** (`4 Item`).
   - Banner tunggal **Proteksi Nominal Terkunci (Read-Only)** dengan toggle **Cara Kerja Proteksi** agar penjelasan keamanan tidak diulang pada setiap baris tagihan.
4. **Daftar Rincian Tagihan Terkelompok (`billingList.js`):**
   - *Toolbar*: tombol **Pilih Semua Aktif**, filter status (**Semua Tagihan**, **Belum Lunas**, **Sudah Lunas (Rp 0)**), dan kolom pencarian (`Cari SPP, UTS, DPP, HER...`).
   - *Grup 1 — Tagihan Aktif (Semester 7, `2026/2027 Ganjil`)*: diletakkan paling atas agar fokus mahasiswa langsung tertuju pada kewajiban yang belum lunas.
   - *Grup 2 — Riwayat Tagihan Lunas (Semester 5 & 6, sisa `Rp 0`)*: dapat dilipat (*collapsible accordion*) untuk menekan beban kognitif tanpa menghilangkan akses riwayat.
5. **Contextual Floating Checkout Bar (`summaryDrawer.js`):** Disembunyikan saat `0` item dipilih agar layar tetap lega; muncul otomatis di dasar layar saat minimal `1` item dipilih lengkap dengan daftar chip item utuh, subtotal per kategori (`SPP`, `DPP`, `Praktikum`, `HER`), total pembayaran, dan tombol **Lanjut Konfirmasi**.
6. **Modal Validasi Identitas Dua Lapis (`confirmModal.js`):** Fokus tunggal di tengah layar dengan kartu identitas netral (non-*warning*) di posisi teratas, daftar item lengkap, total transfer, dan pernyataan verifikasi wajib centang sebelum tombol **Lanjut ke Portal Bank** aktif.

> **Catatan Evolusi Hierarki (`v2.1.0`):** Komponen *3-step progress stepper* (`stepperHeader.js`) pernah diuji pada `v2.0.0`, lalu dihapus dari halaman utama untuk mengurangi kepadatan visual agar alur terasa lebih natural.

---

## 3. Alur Pengguna (*End-to-End User Journey*)

```text
[1] Orientasi & Verifikasi Awal
    └─ Lihat status "Biro Keuangan Terhubung", identitas akun, & ringkasan kewajiban
          │
          ▼
[2] Pencarian, Filter & Seleksi Multi-Tagihan
    └─ Cari/filter item → centang 1 atau lebih tagihan aktif (atau "Pilih Semua Aktif")
    └─ Item lunas (Rp 0) dikecualikan sepenuhnya dari seleksi
          │
          ▼
[3] Tinjauan Ringkasan Mengambang (Floating Bar)
    └─ Panel bawah otomatis muncul → cek item utuh, subtotal kategori, & total Rp
    └─ Klik "Lanjut Konfirmasi"
          │
          ▼
[4] Validasi Identitas Dua Lapis (Modal)
    └─ Cek Nama & NIM tebal di kartu netral → cek rincian item & total transfer
    └─ Centang pernyataan verifikasi → tombol "Lanjut ke Portal Bank" terbuka
          │
          ▼
[5] Tiket Kesiapan Portal Bank (Batas Out of Scope)
    └─ Muncul kode referensi (UMM-KHS-XXXX-XXXX), waktu validasi, & tombol "Salin Kode"
    └─ Proses transfer & PIN dilakukan pada bank mitra (BNI / BRI / Mandiri / BSI)
```

---

## 4. Prinsip Kepercayaan Finansial & Pencegahan Kesalahan

1. **Reduksi Kecemasan Visual (*Calm Financial UI*):**
   - Penjelasan penguncian nominal dipusatkan satu kali di banner keamanan atas (`studentTrustCard.js`) tanpa ikon gembok berulang pada setiap baris.
   - Label kategori dana (`SPP`, `DPP`, `PRAKTIKUM`, `HER`) diseragamkan memakai warna abu-abu netral (*slate*) agar perhatian pengguna terfokus pada nominal dan status tagihan.
   - Kartu identitas pada modal validasi memakai gaya netral *slate* berikon perisai Maroon (bukan warna kuning peringatan) agar tidak memicu kesan kesalahan data.
2. **Pencegahan Kesalahan Berlapis (*Multi-Layer Error Prevention*):**
   - *Lapis 1 (Input):* Nominal `Sisa Kekurangan` dikunci penuh (`disabled`, `readonly`, `tabindex="-1"`, `pointer-events: none`).
   - *Lapis 2 (Eligibilitas):* Tagihan bersisa `Rp 0` tidak memiliki elemen *checkbox* dan ditolak oleh `canSelectBill()` di `js/utils/validator.js`.
   - *Lapis 3 (Konfirmasi):* Tombol akhir terkunci hingga pengguna secara sadar mencentang kebenaran Nama, NIM, dan rincian biaya.
3. **Kejelasan Batas Sistem (*Out of Scope*):**
   - Pada tiket kesiapan akhir, sistem menampilkan catatan ruang lingkup dari `BANK_PARTNER_INFO.outOfScopeNotice` bahwa transfer dan otorisasi PIN dilakukan langsung pada aplikasi *Mobile Banking* atau ATM bank mitra menggunakan NIM atau kode referensi.

---

## 5. Strategi Responsif (*Adaptive Hybrid Layout*)

- **Desktop & Tablet (`≥ 768px`):** Menampilkan tabel terstruktur 7 kolom (`Checkbox` *master select-all*, `Periode & Tempo`, `Jenis Biaya / Nama Tagihan`, `Total Tagihan`, `Sudah Dibayar`, `Sisa Kekurangan`, `Status`) dengan seluruh baris aktif dapat diklik untuk memilih tagihan.
- **Mobile (`< 768px`, diuji pada `375px`):** Menyembunyikan tabel *desktop* dan beralih ke kartu vertikal (`rounded-xl border p-4`, kelas latar `bg-umm-light border-umm-maroon ring-1 ring-umm-maroon` saat terpilih) agar pengguna ponsel tidak perlu melakukan *horizontal scroll* pada daftar tagihan. Seluruh permukaan kartu (`<article>`) dapat disentuh untuk menandai pilihan.

---

## 6. Pemetaan ke 7 Pilar `skills/ux-skill.md`

| Pilar `ux-skill.md` | Cakupan Utama | Dokumen / Kode Implementasi |
| :--- | :--- | :--- |
| **1. Financial Trust & Anxiety-Reduction** | *Floating bar* kontekstual, status Biro Keuangan, tiket siap bank | `studentTrustCard.js`, `summaryDrawer.js`, `confirmModal.js` |
| **2. Information Architecture** | Pengelompokan aktif vs lunas, *collapsible history*, filter & pencarian | `billingList.js`, `billingService.js` |
| **3. Adaptive Hybrid Layout** | Tabel *desktop* (`≥ 768px`) dan kartu *mobile* (`< 768px`) | `css/layout.css`, `billingList.js` |
| **4. Design Tokens & Typography** | Tipografi `tabular-nums`, palet semantik Maroon/Emerald/Amber/Slate | [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md), `css/tokens.css`, `css/components.css` |
| **5. Micro-Interactions & Feedback** | *Skeleton shimmer*, *toast* dinamis, *in-place update* modal, *scroll lock* | [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md), `css/animations.css`, `toast.js` |
| **6. Multi-Layer Error Prevention** | Nominal *read-only*, pengecualian `Rp 0`, validasi identitas dua lapis | `validator.js`, `billingList.js`, `confirmModal.js` |
| **7. Accessibility (A11y)** | `aria-live`, `Escape`, *focus trap*, label ARIA deskriptif | `a11yManager.js`, `index.html`, `summaryDrawer.js` |

---

## 7. Catatan Audit UX & Peluang Penyempurnaan

1. **Ukuran target sentuh *checkbox* *mobile*:** `skills/ux-skill.md` Pilar 3 menganjurkan target sentuh minimal `44×44px`, sedangkan ukuran fisik *checkbox* di kartu *mobile* saat ini `w-5 h-5` (`20×20px`). Pengalaman sentuh tetap terbantu karena seluruh permukaan kartu (`<article>`) dapat diklik.
2. **Konsistensi label status *desktop* vs *mobile*:** Pada `billingList.js`, tagihan belum lunas berlabel **`BELUM LUNAS`** di tabel *desktop*, namun berlabel **`AKTIF`** di kartu *mobile*. Disarankan diseragamkan agar konsisten lintas perangkat.
3. **Perataan kolom tabel *Riwayat Tagihan Lunas*:** Tabel *desktop* pada kelompok lunas belum memiliki elemen `<thead>` sendiri, sehingga lebar kolomnya berpotensi sedikit bergeser dibanding tabel *Tagihan Aktif* di atasnya.
4. **Kontekstualitas tombol *Pilih Semua Aktif*:** Saat filter berpindah ke **Sudah Lunas (Rp 0)**, tombol `Pilih Semua Aktif (4)` tetap tampil di toolbar atas.
5. **Pembersihan artefak lama:** Berkas `js/components/stepperHeader.js` sudah dihapus pada `v2.4.0`. Sisa referensi yang masih dapat dibersihkan pada iterasi berikutnya adalah `WORKFLOW_STEPS` (`js/config/constants.js`) dan properti `currentStep` (`js/core/store.js`).