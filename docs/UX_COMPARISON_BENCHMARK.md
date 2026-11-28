# UX & Architecture Benchmark: Repo 1 (`PRD Only`) vs Repo 2 (`PRD + UX Skill`)

Dokumen ini merangkum hasil evaluasi perbandingan antara kedua *repository* eksperimen **Worksheet 12** menggunakan spesifikasi PRD yang sama persis sebagai variabel kontrol.

## 1. Perbandingan Arsitektur & Tata Kelola AI

| Dimensi Evaluasi | Repo 1: `infokhs-payment-prd-only` | Repo 2: `infokhs-payment-prd-ux-skill` | Dampak Peningkatan |
| :--- | :--- | :--- | :--- |
| **Kontrak Instruksi AI** | Tidak ada (`README.md` PRD saja) | `agent.md` + `skills/ux-skill.md` (7 Pilar UX) | AI memiliki batasan kualitas desain, aturan A11y, dan *self-audit gate* yang terukur. |
| **Modularitas Kode** | 11 file (pola *namespace* global `window.InfoKHS`) | 26 file (**Native ES Modules** + **Pub/Sub Store**) | Pemisahan *concern* bersih antara `config`, `data`, `core`, `utils`, dan `components`. |
| **Design System** | Konfigurasi warna *inline* di HTML | 4 berkas CSS modular (`tokens`, `layout`, `components`, `animations`) | Konsistensi tipografi `tabular-nums`, kontras WCAG AA, dan token jarak terpusat. |

## 2. Perbandingan Pengalaman Pengguna (UX)

| Aspek UX | Kondisi pada Repo 1 (*Baseline*) | Peningkatan pada Repo 2 (*PRD + UX Skill*) | Masalah Riset yang Diselesaikan |
| :--- | :--- | :--- | :--- |
| **Orientasi Alur Transaksi** | Pengguna langsung berpindah dari tabel ke modal tanpa indikator tahapan. | **3-Step Progress Stepper** (`Pilih Tagihan` $ightarrow$ `Validasi Identitas` $ightarrow$ `Tiket Siap ke Bank`). | Menurunkan kecemasan (*User Anxiety*) karena alur pembayaran terbaca jelas. |
| **Struktur Daftar Tagihan** | Semua semester tercampur dalam satu tabel datar. | Pengelompokan **Tagihan Aktif (Sem 7)** vs **Riwayat Lunas (Sem 5 & 6)** yang dapat dilipat (*collapsible*) + fitur **Pencarian**. | Mengurangi beban kognitif (*cognitive load*) saat memindai tagihan yang belum dibayar. |
| **Pengalaman Mobile** | Tabel 7 kolom memerlukan *horizontal scroll* pada layar ponsel. | **Adaptive Hybrid Layout**: Tabel penuh di *desktop*, kartu interaktif ramah sentuhan di *mobile*. | Mencegah salah sentuh *checkbox* pada perangkat seluler. |
| **Ringkasan Checkout** | Menampilkan daftar chip item dan angka total. | Menampilkan **Subtotal per Kategori Dana** (`SPP`, `DPP`, `Praktikum`), chip item utuh, dan total `tabular-nums`. | Memudahkan mahasiswa mencocokkan komponen biaya sebelum membayar. |
| **Pasca-Konfirmasi Bank** | Banner notifikasi statis di bagian atas halaman. | **Tiket Validasi Siap Transfer Bank** dengan kode referensi unik dan tombol *Salin Kode*. | Memberikan bukti validasi konkret sebelum berpindah ke portal bank (*Out of Scope*). |
| **Aksesibilitas (A11y)** | Atribut HTML standar. | Dukungan tombol `Escape`, *focus trap* modal, pengumuman `aria-live="polite"`, dan *toast feedback*. | Mendukung navigasi *keyboard* penuh dan pembaca layar (*screen reader*). |
