# DESIGN SYSTEM (`DESIGN-SYSTEM.md`)

**Proyek:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan (Versi PRD + UX Skill)  
**Versi Dokumentasi:** `v2.4.0` (2026-12-17)  
**Sumber Implementasi:** `index.html` (Tailwind CSS CDN v3), `css/tokens.css` (32 CSS custom properties), `css/layout.css`, `css/components.css`, `css/animations.css`  
**Dokumen Terkait:** [`README.md`](README.md), [`skills/ux-skill.md`](skills/ux-skill.md), [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md), [`UX-SPEC.md`](UX-SPEC.md), [`PRD-VS-PRD-UX-COMPARISON.md`](PRD-VS-PRD-UX-COMPARISON.md)

Dokumen ini mendokumentasikan sistem desain aktual yang berjalan pada antarmuka pembayaran Info KHS UMM—mencakup token warna, verifikasi kontras WCAG 2.1, tipografi, grid responsif, pola komponen UI, elevasi, dan catatan audit konsistensi visual.

---

## 1. Arsitektur Style & Konfigurasi Tailwind

Antarmuka menggunakan kombinasi **Tailwind CSS CDN v3** dan **4 berkas CSS modular** tanpa proses *build/bundler*:

1. **`css/tokens.css`** — 32 variabel `:root`, kelas `.tabular-nums`, *reset* dasar `body`, dan *custom scrollbar*.
2. **`css/layout.css`** — *Shell* aplikasi (`.app-shell`), kontainer responsif (`.app-container`), *floating drawer* (`.sticky-checkout-drawer`), dan visibilitas *desktop/mobile*.
3. **`css/components.css`** — Gaya `.surface-card`, *checkbox* bermerek, `.locked-nominal-field`, baris tabel interaktif, `.focus-ring-umm`, `.category-pill`, dan `.modal-backdrop`.
4. **`css/animations.css`** — 4 *keyframe* mikro-interaksi (`shimmerPulse`, `modalEntrance`, `toastSlideUp`, `ticketReveal`).

### Konfigurasi Warna Kustom (`index.html` — `tailwind.config`)
```js
colors: {
  umm: {
    maroon: '#8B151B',
    dark: '#6D0F14',
    light: '#FDF2F2',
    gold: '#D97706'
  }
}
```
> Aplikasi hanya mendukung **mode terang (*light mode*)**. Tidak ada skema *dark mode* (`prefers-color-scheme`) yang diaktifkan.

---

## 2. Design Tokens — Palet Warna (`css/tokens.css`)

### 2.1 Brand & Institutional (UMM)
| Token CSS | Nilai Hex | Alias Tailwind | Peran Visual |
| :--- | :--- | :--- | :--- |
| `--color-umm-maroon` | `#8b151b` | `umm-maroon` | *Navbar*, aksen *checkbox*, *focus ring*, baris aktif terpilih, batas atas *drawer*, CTA utama |
| `--color-umm-maroon-hover` | `#6d0f14` | `umm-dark` | Status *hover/active* pada tombol utama Maroon |
| `--color-umm-maroon-soft` | `#fdf2f2` | `umm-light` | Latar baris tagihan terpilih & *chip* ringkasan item |
| `--color-umm-maroon-border` | `#fecaca` | — | Garis tepi halus bertema Maroon |

### 2.2 Semantic Status Colors
| Kategori | Token CSS | Nilai Hex | Peran Visual |
| :--- | :--- | :--- | :--- |
| **Success / Lunas** | `--color-success-bg` | `#ecfdf5` | Latar grup riwayat lunas & tiket validasi bank |
| | `--color-success-border` | `#a7f3d0` | Garis tepi elemen status berhasil |
| | `--color-success-text` | `#065f46` | Teks hijau gelap ber-kontras tinggi |
| | `--color-success-solid` | `#059669` | Indikator padat status `LUNAS` (`emerald-600`) |
| **Warning / Aktif** | `--color-warning-bg` | `#fffbeb` | Latar header grup & badge `BELUM LUNAS` |
| | `--color-warning-border` | `#fcd34d` | Garis tepi aksen peringatan lembut |
| | `--color-warning-text` | `#92400e` | Teks status `BELUM LUNAS` (bukan untuk identitas valid) |
| **Info** | `--color-info-bg` | `#eff6ff` | Latar komponen informasional |
| | `--color-info-border` | `#bfdbfe` | Garis tepi komponen informasional |
| | `--color-info-text` | `#1e40af` | Teks informasional |

### 2.3 Neutral Surfaces, Borders & Text
| Grup | Token CSS | Nilai Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Surfaces** | `--color-bg-page` | `#f1f5f9` | Latar belakang kanvas halaman (`body`) |
| | `--color-bg-surface` | `#ffffff` | Kartu utama, tabel aktif, *floating drawer*, panel modal |
| | `--color-bg-subtle` | `#f8fafc` | Header tabel, baris lunas, kartu identitas netral |
| | `--color-bg-locked` | `#f1f5f9` | Latar kolom nominal *read-only* (`.locked-nominal-field`) |
| **Borders** | `--color-border-default` | `#e2e8f0` | Garis tepi kartu, pembagi baris & bagian |
| | `--color-border-strong` | `#cbd5e1` | Garis tepi *input* terkunci, *scrollbar thumb*, *category pill* |
| **Text** | `--color-text-primary` | `#0f172a` | Judul, nominal utama, identitas mahasiswa |
| | `--color-text-secondary` | `#475569` | Deskripsi pendukung & label kolom |
| | `--color-text-muted` | `#64748b` | Meta informasi sekunder (jatuh tempo, catatan kaki) |

### 2.4 Verifikasi Kontras WCAG 2.1
| Pasangan Warna (Teks / Latar) | Rasio | AA Normal (`≥ 4.5:1`) | AA Besar / UI (`≥ 3.0:1`) |
| :--- | :---: | :---: | :---: |
| Putih (`#FFFFFF`) di atas UMM Maroon (`#8B151B`) | **9,46:1** | Lulus | Lulus |
| Putih (`#FFFFFF`) di atas UMM Dark (`#6D0F14`) | **12,15:1** | Lulus | Lulus |
| UMM Maroon (`#8B151B`) di atas Maroon Soft (`#FDF2F2`) | **8,63:1** | Lulus | Lulus |
| Success Text (`#065F46`) di atas Success Bg (`#ECFDF5`) | **7,29:1** | Lulus | Lulus |
| Putih (`#FFFFFF`) di atas `emerald-600` (`#059669`) | **3,77:1** | Belum (lihat Bab 7) | Lulus |
| Putih (`#FFFFFF`) di atas `emerald-700` (`#047857`) | **5,48:1** | Lulus | Lulus |
| Warning Text (`#92400E`) di atas Warning Bg (`#FFFBEB`) | **6,84:1** | Lulus | Lulus |
| `amber-800` (`#92400E`) di atas `amber-100` (`#FEF3C7`) | **6,37:1** | Lulus | Lulus |
| Info Text (`#1E40AF`) di atas Info Bg (`#EFF6FF`) | **8,01:1** | Lulus | Lulus |
| Category Pill Text (`#334155`) di atas Bg (`#F1F5F9`) | **9,45:1** | Lulus | Lulus |
| Text Primary (`#0F172A`) di atas Putih (`#FFFFFF`) | **17,85:1** | Lulus | Lulus |
| Text Primary (`#0F172A`) di atas Locked (`#F1F5F9`) | **16,30:1** | Lulus | Lulus |
| Text Secondary (`#475569`) di atas Putih (`#FFFFFF`) | **7,58:1** | Lulus | Lulus |
| Text Muted (`#64748B`) di atas Putih (`#FFFFFF`) | **4,76:1** | Lulus | Lulus |
| Text Muted (`#64748B`) di atas Page Bg (`#F1F5F9`) | **4,34:1** | Belum (lihat Bab 7) | Lulus |

---

## 3. Tipografi & Presisi Numerik

- **`--font-sans`:** `'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **`--font-mono`:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace`
- **Tabular Numerals (`.tabular-nums`):**
  ```css
  .tabular-nums {
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum" 1;
  }
  ```
  Diterapkan pada seluruh nominal Rupiah (`Rp ...`), jumlah item metrik, kode referensi tiket, dan NIM agar lebar digit seragam dan sejajar lurus secara vertikal.
- **Anti-Pemotongan Teks (`UI-05`, `AC-05`):** Seluruh nama tagihan pada tabel, kartu *mobile*, *chip* *floating drawer*, modal konfirmasi, dan tiket akhir menggunakan `whitespace-normal break-words` tanpa *ellipsis* (`truncate`).

---

## 4. Radii, Elevasi, Z-Index & Scrollbar

### 4.1 Border Radii (`css/tokens.css`)
| Token | Nilai | Penggunaan Umum |
| :--- | :--- | :--- |
| `--radius-sm` | `0.5rem` (`8px`) | Input nominal, tombol filter/sekunder |
| `--radius-md` | `0.75rem` (`12px`) | Kartu metrik, kartu mobile, kotak identitas, CTA utama, *toast* |
| `--radius-lg` | `1rem` (`16px`) | `.surface-card`, kontainer tabel utama, dialog besar |
| `--radius-xl` | `1.25rem` (`20px`) | Wadah sudut sangat membulat |

### 4.2 Elevasi Bayangan (`css/tokens.css`)
| Token | Nilai | Peran |
| :--- | :--- | :--- |
| `--shadow-card` | `0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)` | Elevasi halus kartu di atas kanvas abu-abu |
| `--shadow-drawer` | `0 -10px 28px rgba(15, 23, 42, 0.12)` | Bayangan atas pada *floating checkout drawer* |
| `--shadow-modal` | `0 25px 50px -12px rgba(15, 23, 42, 0.28)` | Pemisahan kedalaman dialog modal dari *backdrop* |

### 4.3 Lapisan Z-Index
| `z-index` | Elemen / File | Keterangan |
| :---: | :--- | :--- |
| `40` | `.sticky-checkout-drawer` (`css/layout.css`) | Selalu berada di atas konten halaman utama |
| `50` | `#toast-container` (`index.html`) | Notifikasi melayang di kanan atas (posisi `top` dinamis mengikuti *navbar*) |
| `50` | `#confirmation-modal-backdrop` (`confirmModal.js`) | *Overlay* dialog validasi identitas dua lapis |

### 4.4 Custom Scrollbar (`css/tokens.css`)
Lebar dan tinggi `6px × 6px`, *track* menggunakan `--color-bg-page` (`#f1f5f9`), *thumb* menggunakan `--color-border-strong` (`#cbd5e1`) dengan `border-radius: 9999px`, dan *hover* `#94a3b8`.

---

## 5. Grid, Spasi & Breakpoint Responsif (`css/layout.css`)

- **`.app-shell`:** `min-height: 100vh; display: flex; flex-direction: column;`
- **`.app-container`:** lebar maksimum `72rem` (`1152px`), terpusat (`margin-inline: auto`), dengan *padding* horizontal adaptif:
  - `< 640px` (*mobile*): `1rem` (`16px`)
  - `≥ 640px` (`sm`): `1.5rem` (`24px`)
  - `≥ 1024px` (`lg`): `2rem` (`32px`)
- **`.main-workspace`:** `padding-top: 1.5rem`, **`padding-bottom: 12rem`** sebagai ruang aman agar konten paling bawah tidak tertutup *floating checkout drawer*.
- **Breakpoint Hibrida Tabel vs Kartu (`768px`):**
  - `< 768px`: `.desktop-table-wrapper` disembunyikan, `.mobile-cards-wrapper` tampil (`flex-direction: column; gap: 0.75rem`).
  - `≥ 768px`: `.desktop-table-wrapper` tampil (`overflow-x: auto`), `.mobile-cards-wrapper` disembunyikan.

---

## 6. Katalog Komponen Visual Utama

| Komponen / Kelas | File | Aturan Visual Utama |
| :--- | :--- | :--- |
| **Top Portal Navbar** | `navbarHeader.js` | Tinggi `h-16` (`64px`), latar `bg-umm-maroon` (`#8B151B`), teks putih, indikator status **`Biro Keuangan Terhubung`** (`bg-black/20` + titik hijau berdenyut `bg-emerald-400 animate-pulse`). |
| **Surface Card** (`.surface-card`) | `css/components.css` | Latar putih, border `1px solid #e2e8f0`, `--radius-lg`, `--shadow-card`. |
| **Brand Checkbox** | `css/components.css` | `accent-color: var(--color-umm-maroon, #8B151B)`. Ukuran `w-4 h-4` di *desktop* dan `w-5 h-5` di kartu *mobile*. |
| **Locked Nominal Field** (`.locked-nominal-field`) | `css/components.css` | Latar `#f1f5f9`, border `#cbd5e1`, teks `#0f172a`, `font-mono` + `tabular-nums`, `user-select: none`, `pointer-events: none`, `cursor: not-allowed`, tanpa ikon gembok berulang. |
| **Bill Row States** | `css/components.css` | `.bill-row-active` (transisi latar `0.15s`, *hover* `#f8fafc`), `.bill-row-selected` (latar `#fdf2f2`, *hover* `#fee2e2`), `.bill-row-paid` (latar `#f8fafc`, `opacity: 0.72`, `user-select: none`). |
| **Category Pills** (`.category-pill`) | `css/components.css` | Seluruh kategori (`.category-spp`, `.category-dpp`, `.category-praktikum`, `.category-her`) diseragamkan abu-abu netral (`#f1f5f9` / `#334155` / border `#cbd5e1`, `0.6875rem`, *uppercase*, tebal). |
| **Accessible Focus Ring** (`.focus-ring-umm`) | `css/components.css` | `:focus-visible` menampilkan `outline: 2px solid #8b151b; outline-offset: 2px;`. |
| **Student Trust Card** | `studentTrustCard.js` | Badge `Identitas Pembayar Terverifikasi`, 3 kotak metrik (`Total Sisa Kewajiban`, `Tagihan Aktif`, `Riwayat Lunas`), dan panel *toggle* **`Cara Kerja Proteksi`**. |
| **Floating Checkout Drawer** (`.sticky-checkout-drawer`) | `css/layout.css`, `summaryDrawer.js` | `position: fixed; bottom: 0;`, border atas `2px solid #8b151b`, tersembunyi saat `0` item, *slide-up* (`0.28s cubic-bezier(0.16, 1, 0.3, 1)`) saat kelas `.is-visible` ditambahkan. |
| **Modal Backdrop & Identity Card** (`.modal-backdrop`) | `css/components.css`, `confirmModal.js` | Latar `rgba(15, 23, 42, 0.65)` dengan `backdrop-filter: blur(4px)`. Panel dialog `max-w-xl rounded-2xl shadow-2xl`. Kartu identitas menggunakan gaya **netral *slate* (`bg-slate-50 border-slate-200`)** berikon perisai Maroon (bukan warna *warning*). |
| **Toast Variants** | `js/utils/toast.js` | `success` (`bg-emerald-900 border-emerald-700`), `info` (`bg-slate-900 border-slate-700`), `warning` (`bg-amber-900 border-amber-700`); seluruhnya teks putih, `rounded-xl`, `role="status"`. |
| **Micro-Interactions** | `css/animations.css` | Rincian lengkap waktu & perilaku animasi (`skeleton-shimmer` `1.4s`, `animate-modal-in` `0.2s`, `animate-toast-in` `0.22s`, `animate-ticket-in` `0.25s`) terdokumentasi di [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md). |

---

## 7. Catatan Audit & Konsistensi Sistem Desain

### 7.1 Perbaikan Selesai
- ~~**Kompatibilitas `shadow-xs` (Tailwind v4):**~~ *(Selesai pada `v2.4.0`)* — Seluruh penggunaan `shadow-xs` pada `js/components/billingList.js` (baris 44 dan 203) serta `js/components/confirmModal.js` (baris 44) telah diganti menjadi `shadow-sm` agar kompatibel dengan Tailwind CSS CDN v3.
- ~~**Token `bg-umm-maroon-soft` belum terdaftar di Tailwind:**~~ *(Selesai)* — Kelas latar kartu *mobile* terpilih pada `js/components/billingList.js` (baris 97) sudah diganti menjadi `bg-umm-light` sesuai `tailwind.config` di `index.html`.

### 7.2 Temuan Aktif (Backlog Iterasi Berikutnya)
1. **Token `bg-umm-maroon-soft` belum terdaftar di Tailwind (`billingList.js` baris 97):** Kelas latar kartu *mobile* terpilih memakai `bg-umm-maroon-soft`, padahal `tailwind.config` di `index.html` mendefinisikan `umm.light` (`#FDF2F2`). Disarankan mengganti ke `bg-umm-light`.
2. **Kontras putih di atas `emerald-600` (`#059669`):** Rasio kontrasnya **3,77:1** (cukup untuk elemen UI/teks besar, di bawah ambang AA normal `4,5:1`). Mengganti ke `bg-emerald-700` (`#047857`) menaikkan rasio menjadi **5,48:1**.
3. **Kontras `--color-text-muted` (`#64748B`) pada kanvas `#F1F5F9`:** Mencapai **4,34:1** (sedikit di bawah `4,5:1`), meskipun di atas kartu putih sudah lulus (**4,76:1**). Gunakan `#475569` jika diletakkan langsung di atas latar halaman abu-abu.
4. **Pemanggilan font `Inter`:** `--font-sans` menyebut `'Inter'`, tetapi belum ada tautan Google Fonts atau berkas *font* lokal di `index.html`, sehingga browser otomatis beralih ke *system UI font*.
5. **Token tidak terpakai & perbedaan minor *hex*:** `umm.gold: '#D97706'` di `tailwind.config` belum dipakai di komponen mana pun. Selain itu, `skills/ux-skill.md` menyebut `#B45309` untuk teks *amber* dan `#047857` untuk *emerald*, sedangkan `css/tokens.css` menggunakan `#92400E` (`--color-warning-text`), `#065F46` (`--color-success-text`), dan `#059669` (`--color-success-solid`).
6. **Cakupan `prefers-reduced-motion`:** Saat ini baru diterapkan pada `.sticky-checkout-drawer` di `css/layout.css`, belum mencakup *keyframe* di `css/animations.css`.
7. **Konsistensi label status & ukuran *checkbox* *mobile*:** Kartu *mobile* menampilkan badge `AKTIF` (bukan `BELUM LUNAS` seperti di tabel *desktop*), dan ukuran *checkbox* *mobile* `w-5 h-5` (`20×20px`) lebih kecil dari anjuran `44×44px` di `ux-skill.md` (terbantu karena seluruh area `<article>` kartu dapat diklik).