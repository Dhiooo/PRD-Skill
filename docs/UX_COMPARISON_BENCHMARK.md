# UX & Architecture Benchmark: Repo 1 (`PRD Only`) vs Repo 2 (`PRD + UX Skill`)

Dokumen ini merangkum hasil evaluasi perbandingan antara kedua *repository* eksperimen **Worksheet 12** menggunakan spesifikasi PRD yang sama persis sebagai variabel kontrol.

- **Live Prototype (Repo 2 — PRD + UX Skill):** [https://prdskill.vercel.app/](https://prdskill.vercel.app/)

## 1. Perbandingan Arsitektur & Tata Kelola AI

| Dimensi Evaluasi | Repo 1: `infokhs-payment-prd-only` | Repo 2: `infokhs-payment-prd-ux-skill` | Dampak Peningkatan |
| :--- | :--- | :--- | :--- |
| **Kontrak Instruksi AI** | Tidak ada (`README.md` PRD saja) | `AGENTS.md` + `skills/ux-skill.md` (7 Pilar UX) | AI memiliki batasan kualitas desain, aturan A11y, dan *self-audit gate* yang terukur. |
| **Modularitas Kode** | 11 file (pola *namespace* global `window.InfoKHS`) | 25+ file (**Native ES Modules** + **Pub/Sub Store**) | Pemisahan *concern* bersih antara `config`, `data`, `core`, `utils`, dan `components`. |
| **Design System** | Konfigurasi warna *inline* di HTML | 4 berkas CSS modular (`tokens`, `layout`, `components`, `animations`) | Konsistensi tipografi `tabular-nums`, aksen warna Maroon UMM, kontras WCAG AA, dan token jarak terpusat. |

## 2. Perbandingan Pengalaman Pengguna (UX)

| Aspek UX | Kondisi pada Repo 1 (*Baseline*) | Peningkatan pada Repo 2 (*PRD + UX Skill*) | Masalah Riset yang Diselesaikan |
| :--- | :--- | :--- | :--- |
| **Orientasi Alur & Ringkasan Checkout** | Panel ringkasan bawah statis sejak awal dan tidak ada rincian kategori dana. | **Contextual Floating Checkout Bar** yang muncul otomatis saat >= 1 item dipilih, dilengkapi **Subtotal per Kategori Dana** (`SPP`, `DPP`, `Praktikum`), chip item utuh, dan total `tabular-nums`. | Mengurangi kepadatan layar awal sekaligus memudahkan mahasiswa mencocokkan komponen biaya sebelum membayar. |
| **Struktur Daftar Tagihan** | Semua semester tercampur dalam satu tabel datar. | Pengelompokan **Tagihan Aktif (Sem 7)** vs **Riwayat Lunas (Sem 5 & 6)** yang dapat dilipat (*collapsible*) + fitur **Pencarian** & **Filter Status**. | Mengurangi beban kognitif (*cognitive load*) saat memindai tagihan yang belum dibayar. |
| **Pengalaman Mobile** | Tabel 7 kolom memerlukan *horizontal scroll* pada layar ponsel. | **Adaptive Hybrid Layout**: Tabel penuh di *desktop*, kartu interaktif ramah sentuhan di *mobile*. | Mencegah salah sentuh *checkbox* pada perangkat seluler. |
| **Validasi Akhir & Pasca-Konfirmasi** | Banner notifikasi statis di bagian atas halaman. | **Modal Validasi Identitas Dua Lapis** (dengan kartu identitas netral non-*warning* & *scroll lock*) serta **Tiket Validasi Siap Transfer Bank** lengkap dengan kode referensi unik dan tombol *Salin Kode*. | Menurunkan kecemasan (*User Anxiety*) dan memberikan bukti validasi konkret sebelum berpindah ke portal bank (*Out of Scope*). |
| **Aksesibilitas (A11y) & Umpan Balik** | Atribut HTML standar. | Dukungan tombol `Escape`, *focus trap* modal, pengumuman `aria-live="polite"`, dan *viewport-aware toast feedback*. | Mendukung navigasi *keyboard* penuh, pembaca layar (*screen reader*), dan umpan balik interaksi yang adaptif. |