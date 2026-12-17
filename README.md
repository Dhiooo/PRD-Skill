# PRODUCT REQUIREMENT DOCUMENT (PRD)
**Proyek:** Multi-Selection & Checkout Menu Pembayaran Info KHS UMM (Versi PRD + UX Skill)  
**Nama Mahasiswa:** Mochammad Eriza Anwar  
**NIM:** 202310370311197  
**Tanggal Analisis:** 28 November 2026  
**Eksperimen:** Worksheet 12 — Vibe Coding Prototype (Repository 2: PRD + UX Skill)  
**Repository GitHub:** [https://github.com/dhiooo/PRD-Skill](https://github.com/dhiooo/PRD-Skill)  
**Live Deployment (Vercel):** [https://prdskill.vercel.app/](https://prdskill.vercel.app/)  

---

## 0. EXPERIMENT CONTEXT & ARCHITECTURE ARTIFACTS
Repository ini merupakan **eksperimen pembanding (Versi 2: PRD + UX Skill)** terhadap Repository 1 (`infokhs-payment-prd-only`). Dokumen PRD di bawah ini (Bab 1–9) dipertahankan **identik sebagai variabel kontrol**, sementara peningkatan arsitektur antarmuka, psikologi kepercayaan finansial, aksesibilitas, dan mikro-interaksi dikendalikan serta didokumentasikan oleh berkas berikut:
- **Live Application:** [https://prdskill.vercel.app/](https://prdskill.vercel.app/) — Prototipe interaktif ter-deploy di Vercel.
- **UX Skill Specification:** [`skills/ux-skill.md`](skills/ux-skill.md) — Standar 7 Pilar UX Engineering untuk antarmuka pembayaran akademik.
- **AI Agent Blueprint:** [`AGENTS.md`](AGENTS.md) — Kontrak instruksi sistem, urutan pembacaan konteks, aturan modularitas, dan *self-audit checklist*.
- **Acceptance Criteria:** [`ACCEPTANCE-CRITERIA.md`](ACCEPTANCE-CRITERIA.md) — Spesifikasi formal *Given–When–Then* dan *boundary state* untuk `AC-01` s/d `AC-07`, `UX-01`, dan `UX-02`.
- **Design System:** [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) — Token warna, verifikasi kontras WCAG 2.1, tipografi `tabular-nums`, aturan komponen UI, dan catatan audit visual.
- **Interaction Specification:** [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md) — Mikro-interaksi, animasi, pengelolaan modal, *toast* dinamis, dan aksesibilitas *keyboard*.
- **UX Specification:** [`UX-SPEC.md`](UX-SPEC.md) — Persona, *user needs*, arsitektur informasi, alur transaksi *end-to-end*, dan pemetaan 7 Pilar UX.
- **Deep Comparison Report:** [`PERBANDINGAN PRD ONLY & PRD+SKILL.md`](PERBANDINGAN%20PRD%20ONLY%20%26%20PRD%2BSKILL.md) — Perbandingan mendalam `PRD Only` vs `PRD + UX Skill` (metrik kode, UX *side-by-side*, serta hasil *Usability Testing* Useberry & Worksheet 13).
- **UX Benchmark Summary:** [`docs/UX_COMPARISON_BENCHMARK.md`](docs/UX_COMPARISON_BENCHMARK.md) — Ringkasan perbandingan teknis & UX antara Repo 1 (*Baseline*) dan Repo 2 (*Enhanced*).
- **Acceptance Verification:** [`docs/ACCEPTANCE_TEST.md`](docs/ACCEPTANCE_TEST.md) — Hasil pengujian matriks `AC-01` s/d `AC-07`, `UX-01`, dan `UX-02`.
- **Release History:** [`CHANGELOG.md`](CHANGELOG.md) — Riwayat iterasi pengembangan (`v1.0.0` s/d `v2.4.0`).

---

## 1. PRODUCT OVERVIEW
Fitur Multi-Selection & Checkout Menu Pembayaran Info KHS UMM dirancang untuk menyederhanakan proses pembayaran tagihan (SPP/DPP) mahasiswa. Produk ini memungkinkan pengguna memilih beberapa item tagihan sekaligus dan memvalidasi total pembayaran dalam satu alur yang terintegrasi, mengurangi kebutuhan untuk input manual yang berulang.

## 2. PROBLEM STATEMENT
Mahasiswa (pengguna) merasa cemas, lelah, dan was-was saat melunasi tagihan Info KHS karena alur seleksi yang tidak efisien (*scroll & reload loop*), input nominal yang bebas diedit manual (rawan salah ketik), ambiguitas penulisan jenis biaya, dan ketiadaan validasi identitas sebelum dialihkan ke portal bank.

## 3. TARGET USERS, STAKEHOLDER & USER NEEDS
### 3.1 Primary User
Mahasiswa aktif Universitas Muhammadiyah Malang (UMM) lintas fakultas yang melakukan pembayaran tagihan SPP dan DPP secara mandiri melalui Info KHS.

### 3.2 User Persona
- **Riki (21 Tahun, Mahasiswa Aktif):** Ingin membayar tagihan semester secara cepat dan aman tanpa takut salah sasaran transfer. Sangat berhati-hati dan selalu mengecek ulang rincian tagihan karena tidak percaya pada antarmuka sistem saat ini.

### 3.3 User Needs
- **UN-01:** Kepastian bahwa nominal yang dibayarkan sudah valid dan akurat tanpa harus mengetik angka secara manual.
- **UN-02:** Kemudahan memilih beberapa item tagihan (SPP & DPP) sekaligus secara instan tanpa proses *page reload*.
- **UN-03:** Transparansi rincian nama tagihan utuh dan validasi identitas (Nama & NIM) untuk menghindari salah transfer.
- **UN-04:** Indikator visual yang jelas secara sekilas untuk membedakan antara tagihan yang belum dibayar dengan yang sudah lunas.

### 3.4 Stakeholder
1. Biro Keuangan UMM (Memastikan penerimaan dana sesuai tagihan).
2. Tim IT/Pengembang Info KHS (Mengelola sistem dan integrasi).

## 4. PRODUCT GOALS
1. Menurunkan tingkat kecemasan pengguna (*User Anxiety*) saat transaksi.
2. Mempercepat durasi penyelesaian pembayaran (*time-to-task*).
3. Mengurangi angka *human error* pada input nominal tagihan hingga 0%.

## 5. PRODUCT SCOPE
### 5.1 In Scope
Perombakan antarmuka menu Keuangan > Pembayaran pada Info KHS, termasuk tabel daftar tagihan, logika pemilihan item (*checkbox*), kalkulasi dinamis, dan halaman ringkasan/konfirmasi akhir.

### 5.2 Out of Scope
Desain antarmuka portal pembayaran bank pihak ketiga (*Payment Gateway*, *Virtual Account*, atau *M-Banking*).

## 6. FUNCTIONAL REQUIREMENTS
- **FR-01:** Sistem menyediakan elemen *Checkbox* pada setiap baris tagihan yang sisa kekurangannya > Rp0.
- **FR-02:** Sistem mengalkulasi total tagihan secara *asynchronous* (*real-time* tanpa *page reload*) setiap kali *checkbox* dicentang.
- **FR-03:** Sistem mengunci (*lock*) nilai nominal pembayaran berdasarkan *database* (tidak dapat diedit manual).
- **FR-04:** Sistem menyembunyikan fungsi "Bayar" atau *Checkbox* jika tagihan memiliki nilai kekurangan Rp0.
- **FR-05:** Sistem menarik (GET) dan menampilkan data identitas mahasiswa (Nama, NIM, Jurusan) pada halaman/modal ringkasan akhir sebelum integrasi bank.

## 7. UX REQUIREMENTS
- **UI-01:** Kolom nominal berada pada *state disabled/read-only* dengan warna latar visual abu-abu terang.
- **UI-02:** Tagihan lunas (Rp0) memiliki *badge* "LUNAS" berwarna hijau kontras, dan baris tabel diredupkan (*dimmed*).
- **UI-03:** Panel ringkasan mengambang (*sticky*) agar pengguna selalu melihat total harga saat men-*scroll* tabel utama.
- **UI-04:** Nama dan NIM mahasiswa di halaman konfirmasi akhir ditampilkan dengan *font* tebal (Bold) di bagian paling atas.
- **UI-05:** Label jenis biaya (contoh: "UTS", "HER") ditampilkan utuh dan tidak terpotong di semua panel.

## 8. USER STORIES
- As a mahasiswa, I want to memilih beberapa tagihan sekaligus menggunakan *checkbox*, so that saya tidak perlu menunggu *reload* dan *scroll* berulang kali.
- As a mahasiswa, I want to melihat nominal tagihan terkunci secara otomatis, so that saya tidak cemas akan melakukan kesalahan ketik (*human error*).
- As a mahasiswa, I want to melihat label warna "LUNAS" pada tagihan bersisa Rp0, so that saya tidak bingung membedakannya dengan tagihan aktif.
- As a mahasiswa, I want to melihat validasi identitas (Nama, NIM) sebelum dialihkan ke bank, so that saya yakin 100% tagihan dibayarkan ke akun saya sendiri.
- As a mahasiswa, I want to melihat rincian nama tagihan yang konsisten dan utuh, so that saya tidak ragu terhadap jenis biaya yang sedang dibayar.

## 9. ACCEPTANCE CRITERIAS
- **AC-01:** Pengguna dapat mencentang lebih dari satu tagihan dan melihat total harga ter-*update* seketika.
- **AC-02:** Pengguna tidak dapat mengklik, mengedit, atau menghapus angka nominal pada tagihan aktif.
- **AC-03:** Baris tagihan dengan kekurangan Rp0 dipastikan tidak memiliki elemen interaktif (*checkbox*/tombol bayar) yang aktif.
- **AC-04:** Layar konfirmasi akhir sukses menampilkan rincian Nama, NIM, dan daftar tagihan secara akurat sebelum pengguna menekan tombol lanjut ke bank.
- **AC-05:** Seluruh label jenis biaya (seperti "UTS", "UAS", dan "HER") ditampilkan utuh tanpa terpotong pada tabel, panel ringkasan, maupun modal konfirmasi.
- **AC-06:** Panel ringkasan pembayaran tetap mengambang (*sticky*) di bagian bawah layar sehingga total tagihan selalu terlihat saat tabel di-*scroll*.
- **AC-07:** Tombol "Lanjut Konfirmasi" otomatis nonaktif (*disabled*) saat belum ada tagihan yang dicentang (total Rp0), dan tombol "Lanjut ke Portal Bank" terkunci sebelum kotak validasi identitas dicentang.

---

## 10. MODULAR SOFTWARE ARCHITECTURE
Aplikasi dibangun menggunakan **Native ES Modules (`import`/`export`)**, **Reactive Pub/Sub State Store**, dan **CSS Design Tokens** tanpa dependensi *bundler* berat:
- `AGENTS.md` & `skills/ux-skill.md` — Tata kelola AI & spesifikasi desain pengalaman pengguna.
- `ACCEPTANCE-CRITERIA.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `PERBANDINGAN PRD ONLY & PRD+SKILL.md`, & `CHANGELOG.md` — Spesifikasi kriteria penerimaan, desain, interaksi, UX, perbandingan eksperimen, dan riwayat rilis.
- `docs/` — `ACCEPTANCE_TEST.md` (matriks uji penerimaan) & `UX_COMPARISON_BENCHMARK.md` (ringkasan komparasi).
- `index.html` — Struktur semantik HTML5 dengan dukungan ARIA & *skeleton loader*.
- `css/` — `tokens.css`, `layout.css`, `components.css`, dan `animations.css`.
- `js/config/constants.js` — Konstanta kanal pembayaran bank, kategori biaya, dan status filter.
- `js/data/mockBillingData.js` — Dataset profil mahasiswa & rincian tagihan multi-semester.
- `js/core/` — `store.js` (Pub/Sub state), `billingService.js` (kalkulasi kategori & tiket), dan `a11yManager.js` (*focus trap* & `aria-live`).
- `js/utils/` — `formatter.js` (IDR & tanggal), `validator.js` (penjaga integritas), dan `toast.js` (notifikasi instan).
- `js/components/` — `navbarHeader.js`, `studentTrustCard.js`, `billingList.js`, `summaryDrawer.js` (*dynamic floating bar*), dan `confirmModal.js`.
- `js/main.js` — *Entry point* utama aplikasi.

---

## 11. HOW TO RUN LOCALLY (CARA MENJALANKAN)
Proyek ini tidak memerlukan `npm install`, *bundler*, maupun proses *build*. Namun, karena seluruh logika dimuat menggunakan **Native ES Modules** (`<script type="module" src="./js/main.js"></script>`), berkas `index.html` **harus dijalankan melalui HTTP server lokal** (bukan dibuka langsung via protokol `file://` / klik dua kali) agar tidak terblokir kebijakan CORS browser.

### Opsi 1 — Akses Langsung (Tanpa Instalasi)
Buka versi produksi yang sudah ter-deploy di Vercel:  
[https://prdskill.vercel.app/](https://prdskill.vercel.app/)

### Opsi 2 — VS Code Live Server (Paling Praktis)
1. *Clone* repository ini (atau ekstrak arsip ZIP):
   ```bash
   git clone [https://github.com/dhiooo/PRD-Skill.git](https://github.com/dhiooo/PRD-Skill.git)
   cd PRD-Skill
   ```
2. Buka folder proyek di **Visual Studio Code**.
3. Pastikan ekstensi **Live Server** (Ritwick Dey) sudah terpasang.
4. Klik kanan pada `index.html` → pilih **Open with Live Server**.

### Opsi 3 — Python HTTP Server
Jalankan perintah berikut dari dalam folder *root* proyek (sejajar `index.html`):
```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000` di browser. *(Pada macOS/Linux tertentu gunakan `python3 -m http.server 8000`.)*

### Opsi 4 — Node.js (`npx serve`)
Jika Node.js tersedia di komputer:
```bash
npx serve .
```
Lalu buka URL lokal yang muncul di terminal (umumnya `http://localhost:3000`).

> **Catatan Koneksi Internet & Data:** Koneksi internet diperlukan saat membuka halaman agar **Tailwind CSS CDN** (`cdn.tailwindcss.com`) termuat sempurna. Seluruh data mahasiswa dan tagihan berasal dari data simulasi lokal (`js/data/mockBillingData.js`) sehingga tidak memerlukan *database* maupun *backend* terpisah.