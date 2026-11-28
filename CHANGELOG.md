# Changelog

Semua perubahan dan iterasi pengembangan pada prototipe **Menu Pembayaran Info KHS UMM (Versi PRD + UX Skill)** didokumentasikan di berkas ini.

## [2.3.0] - 2026-11-28
### Added
- **Live Production Deployment (`README.md`, `docs/UX_COMPARISON_BENCHMARK.md`):** Menambahkan tautan *live demo* Vercel (`https://prdskill.vercel.app/`) ke dokumentasi proyek sebagai bukti publikasi aplikasi hasil eksperimen.

## [2.2.2] - 2026-11-28
### Changed
- **Dynamic Viewport-Aware Toast Positioning (`index.html`, `js/main.js`):** Mengubah posisi `#toast-container` dari jarak statis `top-20` menjadi kalkulasi dinamis mengikuti posisi *navbar* portal (`Math.max(16, navBottom + 12)`), sehingga notifikasi tetap berada di pojok kanan atas (`16px`) saat pengguna men-*scroll* ke bawah dan otomatis turun ke bawah *navbar* merah saat halaman kembali ke posisi paling atas.

## [2.2.1] - 2026-11-28
### Fixed
- **Bank Ticket Re-animation Flicker (`js/components/confirmModal.js`):** Mencegah `renderBankTicket` menimpa ulang DOM dan memutar ulang animasi `animate-ticket-in` setiap kali pengguna mencentang atau menghapus centang *checkbox* saat tiket validasi bank masih terbuka di halaman.

## [2.2.0] - 2026-11-28
### Changed
- **Visual De-cluttering on Billing Rows (`js/components/billingList.js`):** Menghapus ikon gembok berulang pada kolom nominal di setiap baris tabel dan kartu *mobile* agar mata pengguna lebih nyaman memindai angka.
- **Concise Terminology (`js/components/billingList.js`, `js/components/summaryDrawer.js`):** Menyederhanakan label pada judul kolom tabel menjadi `Sisa Kekurangan` dan label ringkasan bawah menjadi `Total Pembayaran`, sehingga penjelasan proteksi nominal cukup muncul satu kali pada kartu atas.
- **Unified Neutral Category Badges (`css/components.css`):** Menyeragamkan seluruh label kategori (`SPP`, `DPP`, `PRAKTIKUM`, `HER`) menggunakan warna abu-abu netral (*slate*) yang tenang agar fokus visual tetap pada status dan nominal.
- **Non-Warning Identity Card in Modal (`js/components/confirmModal.js`):** Mengubah kotak identitas mahasiswa pada modal validasi dari kuning (*warning*) menjadi kartu netral *slate* berikon perisai Maroon agar tidak menimbulkan kesan peringatan kesalahan data.
- **Brand-Aligned Checkboxes (`css/components.css`):** Menerapkan `accent-color: #8B151B` (Maroon UMM) pada seluruh *checkbox* untuk menggantikan warna biru bawaan *browser*.

### Fixed
- **Modal Background Scroll Lock (`js/components/confirmModal.js`):** Mengunci *scroll* pada `document.body` serta menambahkan `overscroll-contain` saat modal konfirmasi terbuka, sehingga halaman beranda di belakang modal tidak ikut tergulir meskipun hanya 1 item tagihan yang dipilih.

## [2.1.0] - 2026-11-28
### Changed
- **Dynamic Floating Checkout Bar (`css/layout.css`, `js/components/summaryDrawer.js`):** Mengubah ringkasan pembayaran dari elemen statis di dasar halaman menjadi *fixed floating bar* yang otomatis muncul dengan animasi *slide-up* saat minimal 1 tagihan dipilih dan tetap mengikuti posisi *scroll* layar.
- **Streamlined Page Hierarchy (`index.html`, `js/main.js`):** Menghapus komponen *3-step progress stepper* (`stepperHeader`) untuk mengurangi kepadatan visual dan membuat alur antarmuka lebih natural.

### Fixed
- **Confirmation Modal Scroll Stability (`js/components/confirmModal.js`):** Memperbarui status *checkbox* validasi identitas dan tombol *Lanjut ke Portal Bank* secara *in-place* tanpa merender ulang seluruh DOM modal, sehingga posisi *scroll* modal tidak melompat kembali ke atas saat dicentang.

## [2.0.0] - 2026-11-28
### Added
- **UX Skill & Agent Governance:** Menambahkan `skills/ux-skill.md` (7 Pilar UX Engineering) dan `agent.md` sebagai kontrak eksekusi AI Agent.
- **Reactive Pub/Sub Store (`js/core/store.js`):** Membangun manajemen *state* terpusat untuk sinkronisasi instan antara daftar tagihan, *stepper*, *sticky summary drawer*, dan modal konfirmasi.
- **3-Step Progress Stepper (`js/components/stepperHeader.js`):** Menambahkan indikator tahapan transaksi (`Pilih Tagihan` -> `Validasi Identitas` -> `Tiket Siap ke Bank`).
- **Adaptive Hybrid Layout (`js/components/billingList.js`):** Menghadirkan tampilan tabel terstruktur untuk *desktop* dan kartu interaktif ramah sentuhan untuk *mobile*, lengkap dengan pengelompokan semester, *collapsible* riwayat lunas, serta pencarian kata kunci.
- **Category Breakdown & Toast Feedback (`js/components/summaryDrawer.js`, `js/utils/toast.js`):** Menambahkan rincian subtotal per kategori dana (`SPP`, `DPP`, `Praktikum`) pada *sticky drawer* serta notifikasi *toast* interaktif.
- **Bank Readiness Ticket (`js/components/confirmModal.js`):** Meningkatkan alur pasca-konfirmasi menjadi tiket validasi siap transfer lengkap dengan kode referensi dan tombol salin.
- **Accessibility Manager (`js/core/a11yManager.js`):** Menambahkan dukungan tombol `Escape`, *focus trap* modal, dan `aria-live` announcer.
- **Benchmark Documentation (`docs/UX_COMPARISON_BENCHMARK.md`, `docs/ACCEPTANCE_TEST.md`):** Mendokumentasikan perbandingan komprehensif antara Repo 1 (*PRD Only*) dan Repo 2 (*PRD + UX Skill*).

## [1.0.0] - 2026-11-28
### Added
- Inisialisasi repository kedua dengan spesifikasi PRD (`README.md`) yang identik dengan Repository 1 sebagai variabel kontrol eksperimen Worksheet 12.