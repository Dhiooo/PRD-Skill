# Changelog

Semua perubahan dan iterasi pengembangan pada prototipe **Menu Pembayaran Info KHS UMM (Versi PRD + UX Skill)** didokumentasikan di berkas ini.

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
- **3-Step Progress Stepper (`js/components/stepperHeader.js`):** Menambahkan indikator tahapan transaksi (`Pilih Tagihan` $
ightarrow$ `Validasi Identitas` $
ightarrow$ `Tiket Siap ke Bank`).
- **Adaptive Hybrid Layout (`js/components/billingList.js`):** Menghadirkan tampilan tabel terstruktur untuk *desktop* dan kartu interaktif ramah sentuhan untuk *mobile*, lengkap dengan pengelompokan semester, *collapsible* riwayat lunas, serta pencarian kata kunci.
- **Category Breakdown & Toast Feedback (`js/components/summaryDrawer.js`, `js/utils/toast.js`):** Menambahkan rincian subtotal per kategori dana (`SPP`, `DPP`, `Praktikum`) pada *sticky drawer* serta notifikasi *toast* interaktif.
- **Bank Readiness Ticket (`js/components/confirmModal.js`):** Meningkatkan alur pasca-konfirmasi menjadi tiket validasi siap transfer lengkap dengan kode referensi dan tombol salin.
- **Accessibility Manager (`js/core/a11yManager.js`):** Menambahkan dukungan tombol `Escape`, *focus trap* modal, dan `aria-live` announcer.
- **Benchmark Documentation (`docs/UX_COMPARISON_BENCHMARK.md`, `docs/ACCEPTANCE_TEST.md`):** Mendokumentasikan perbandingan komprehensif antara Repo 1 (*PRD Only*) dan Repo 2 (*PRD + UX Skill*).

## [1.0.0] - 2026-11-28
### Added
- Inisialisasi repository kedua dengan spesifikasi PRD (`README.md`) yang identik dengan Repository 1 sebagai variabel kontrol eksperimen Worksheet 12.
