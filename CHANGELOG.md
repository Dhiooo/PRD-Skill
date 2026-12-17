# Changelog

Semua perubahan dan iterasi pengembangan pada prototipe **Menu Pembayaran Info KHS UMM (Versi PRD + UX Skill)** didokumentasikan di berkas ini.

## [2.4.0] - 2026-12-17
### Added
- **Acceptance Criteria Specification (`ACCEPTANCE-CRITERIA.md`):** Menambahkan spesifikasi formal skenario *Given–When–Then* dan *boundary state* untuk `AC-01` s/d `AC-07`, `UX-01`, dan `UX-02`.
- **Design System Documentation (`DESIGN-SYSTEM.md`):** Mendokumentasikan token warna, verifikasi kontras WCAG 2.1, tipografi `tabular-nums`, aturan komponen UI, serta catatan audit konsistensi visual.
- **Interaction Specification (`INTERACTION-SPEC.md`):** Mendokumentasikan mikro-interaksi, transisi animasi, mekanisme modal konfirmasi, posisi dinamis *toast*, dan aksesibilitas *keyboard*.
- **UX Specification (`UX-SPEC.md`):** Merangkum persona, *user needs* (`UN-01` s/d `UN-04`), arsitektur informasi, alur transaksi *end-to-end*, prinsip *calm financial UI*, serta pemetaan ke 7 Pilar `skills/ux-skill.md`.
- **Deep Comparison Report (`PERBANDINGAN PRD ONLY & PRD+SKILL.md`):** Menambahkan analisis perbandingan komprehensif antara Repo 1 (`dhiooo/infokhs-payment-prd-only`) dan Repo 2 (`dhiooo/prd-skill`), lengkap dengan metrik arsitektur terbaru, perbandingan UX *side-by-side*, ringkasan hasil *Usability Testing* (Useberry & Worksheet 13, `n = 6`), koreksi atas `docs/UX_COMPARISON_BENCHMARK.md`, status perbaikan `v2.4.0`, dan daftar backlog iterasi berikutnya.

### Changed
- **AI Agent Blueprint (`agent.md` → `AGENTS.md`):** Menyesuaikan nama berkas kontrak agen menjadi `AGENTS.md`, menambahkan `ACCEPTANCE-CRITERIA.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, dan `CHANGELOG.md` pada urutan baca wajib, serta menyelaraskan standar kode dan 10 poin *self-audit gate* dengan kode aktual.
- **Documentation Sync (`README.md`, `docs/ACCEPTANCE_TEST.md`):** Menambahkan tautan *repository* GitHub (`https://github.com/dhiooo/PRD-Skill`) di header `README.md`, memperbarui Bab 0 dan Bab 10 agar mengarah ke `AGENTS.md`, `ACCEPTANCE-CRITERIA.md`, `PERBANDINGAN PRD ONLY & PRD+SKILL.md` (tautan *URL-encoded*), serta `UX-02` (Bab 1–9 tetap identik sebagai variabel kontrol). Memperbarui sintaks perintah `git clone` di Bab 11 `README.md`, memperbarui bukti verifikasi `AC-02` (tanpa ikon gembok berulang di setiap baris), dan menambahkan baris `UX-02` pada `docs/ACCEPTANCE_TEST.md`.

### Fixed
- **Tailwind v3 Shadow Compatibility (`js/components/billingList.js`, `js/components/confirmModal.js`):** Mengganti kelas Tailwind v4 `shadow-xs` menjadi `shadow-sm` pada *badge* status `LUNAS` (`billingList.js` baris 44), tombol filter aktif (`billingList.js` baris 203), dan kotak ikon centang tiket validasi bank (`confirmModal.js` baris 44) agar bayangan ter-render normal pada Tailwind CSS CDN v3.
- **Unregistered Tailwind Token (`js/components/billingList.js`):** Mengganti kelas `bg-umm-maroon-soft` menjadi `bg-umm-light` pada kartu *mobile* terpilih (baris 97) sesuai definisi `tailwind.config` di `index.html`.

### Removed
- **Unused Stepper Component (`js/components/stepperHeader.js`):** Menghapus berkas komponen *3-step progress stepper* (74 baris) yang sudah tidak digunakan sejak `v2.1.0`.

### Notes
- Beberapa sisa teknis dan temuan minor dari tahap evaluasi sengaja belum diubah pada rilis ini—mencakup `WORKFLOW_STEPS` (`js/config/constants.js`), properti `currentStep` (`js/core/store.js`), konsistensi label `BELUM LUNAS`/`AKTIF`, `<thead>` tabel Riwayat Lunas, perilaku `.trim()` pencarian *real-time*, cakupan `prefers-reduced-motion`, skrip `useberryScript.js` (`index.html`), serta temuan *Usability Testing* Worksheet 13—dan seluruhnya terdokumentasi di `PERBANDINGAN PRD ONLY & PRD+SKILL.md` untuk iterasi `v2.5.0` / `v3.0.0` mendatang.

## [2.3.0] - 2026-11-28
### Added
- **Live Production Deployment (`README.md`, `docs/UX_COMPARISON_BENCHMARK.md`):** Menambahkan tautan *live demo* Vercel (`https://prdskill.vercel.app/`) ke dokumentasi proyek sebagai bukti publikasi aplikasi hasil eksperimen.

## [2.2.2] - 2026-11-28
### Changed
- **Dynamic Viewport-Aware Toast Positioning (`index.html`, `js/main.js`):** Mengubah posisi `#toast-container` dari jarak statis `top-20` menjadi kalkulasi dinamis mengikuti posisi *navbar* portal (`Math.max(16, Math.round(navBottom + 12))`), sehingga notifikasi tetap berada di pojok kanan atas (`16px`) saat pengguna men-*scroll* ke bawah dan otomatis turun ke bawah *navbar* merah saat halaman kembali ke posisi paling atas.

## [2.2.1] - 2026-11-28
### Fixed
- **Bank Ticket Re-animation Flicker (`js/components/confirmModal.js`):** Mencegah `renderBankTicket` menimpa ulang DOM dan memutar ulang animasi `animate-ticket-in` setiap kali pengguna mencentang atau menghapus centang *checkbox* saat tiket validasi bank masih terbuka di halaman.

## [2.2.0] - 2026-11-28
### Changed
- **Visual De-cluttering on Billing Rows (`js/components/billingList.js`):** Menghapus ikon gembok berulang pada kolom nominal di setiap baris tabel dan kartu *mobile* agar mata pengguna lebih nyaman memindai angka.
- **Concise Terminology (`js/components/billingList.js`, `js/components/summaryDrawer.js`):** Menyederhanakan label pada judul kolom tabel menjadi `Sisa Kekurangan` dan label ringkasan bawah menjadi `Total Pembayaran`, sehingga penjelasan proteksi nominal cukup muncul satu kali pada kartu atas.
- **Unified Neutral Category Badges (`css/components.css`):** Menyeragamkan seluruh label kategori (`SPP`, `DPP`, `PRAKTIKUM`, `HER`) menggunakan warna abu-abu netral (*slate*) yang tenang agar fokus visual tetap pada status dan nominal.
- **Non-Warning Identity Card in Modal (`js/components/confirmModal.js`):** Mengubah kotak identitas mahasiswa pada modal validasi dari kuning (*warning*) menjadi kartu netral *slate* berikon perisai Maroon agar tidak menimbulkan kesan peringatan kesalahan data.
- **Brand-Aligned Checkboxes (`css/components.css`):** Menerapkan `accent-color: var(--color-umm-maroon, #8B151B)` (Maroon UMM) pada seluruh *checkbox* untuk menggantikan warna biru bawaan *browser*.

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
- **Category Breakdown & Toast Feedback (`js/components/summaryDrawer.js`, `js/utils/toast.js`):** Menambahkan rincian subtotal per kategori dana (`SPP`, `DPP`, `Praktikum`, `HER`) pada *sticky drawer* serta notifikasi *toast* interaktif.
- **Bank Readiness Ticket (`js/components/confirmModal.js`):** Meningkatkan alur pasca-konfirmasi menjadi tiket validasi siap transfer lengkap dengan kode referensi dan tombol salin.
- **Accessibility Manager (`js/core/a11yManager.js`):** Menambahkan dukungan tombol `Escape`, *focus trap* modal, dan `aria-live` announcer.
- **Benchmark Documentation (`docs/UX_COMPARISON_BENCHMARK.md`, `docs/ACCEPTANCE_TEST.md`):** Mendokumentasikan perbandingan komprehensif antara Repo 1 (*PRD Only*) dan Repo 2 (*PRD + UX Skill*).

## [1.0.0] - 2026-11-28
### Added
- Inisialisasi repository kedua dengan spesifikasi PRD (`README.md`) yang identik dengan Repository 1 sebagai variabel kontrol eksperimen Worksheet 12.