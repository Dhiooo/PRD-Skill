# PERBANDINGAN MENDALAM: `PRD ONLY` vs `PRD + UX SKILL` (`PERBANDINGAN PRD ONLY & PRD+SKILL.md`)

**Proyek:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan  
**Mahasiswa:** Mochammad Eriza Anwar (`202310370311197`)  
**Cakupan Perbandingan:**
- **Repo 1 (*Baseline* — PRD Only):** `dhiooo/infokhs-payment-prd-only`
  - Vercel: [https://infokhs-payment-prd-only-fylu.vercel.app/](https://infokhs-payment-prd-only-fylu.vercel.app/)
  - GitHub Pages: [https://dhiooo.github.io/infokhs-payment-prd-only/](https://dhiooo.github.io/infokhs-payment-prd-only/)
- **Repo 2 (*Eksperimen* — PRD + UX Skill):** `dhiooo/prd-skill`
  - Vercel: [https://prdskill.vercel.app/](https://prdskill.vercel.app/)

**Sumber Data:** Audit langsung kode sumber kedua repository, `Bukti_Rekap_Useberry.xlsx` (6 responden, 18 rekaman *task*), dan `WORKSHEET 13 Usability Testing - Menguji Rancangan dengan Pengguna.docx` (11 Desember 2026).  
**Dokumen Terkait:** [`README.md`](README.md), [`AGENTS.md`](AGENTS.md), [`skills/ux-skill.md`](skills/ux-skill.md), [`ACCEPTANCE-CRITERIA.md`](ACCEPTANCE-CRITERIA.md), [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md), [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md), [`UX-SPEC.md`](UX-SPEC.md), [`docs/ACCEPTANCE_TEST.md`](docs/ACCEPTANCE_TEST.md), [`docs/UX_COMPARISON_BENCHMARK.md`](docs/UX_COMPARISON_BENCHMARK.md), [`CHANGELOG.md`](CHANGELOG.md)

---

## 1. Metodologi & Variabel Kontrol

Eksperimen ini membandingkan dua hasil implementasi antarmuka menggunakan **spesifikasi produk yang sama persis** sebagai variabel kontrol dan **penambahan kontrak instruksi UX** sebagai variabel perlakuan (*treatment*).

| Komponen Kontrol | Repo 1 (`PRD Only`) | Repo 2 (`PRD + UX Skill`) | Status |
| :--- | :--- | :--- | :--- |
| **Isi PRD (`README.md` Bab 1–9)** | Spesifikasi *Problem*, Persona Riki, `UN-01` s/d `UN-04`, `FR-01` s/d `FR-05`, `UI-01` s/d `UI-05`, dan *User Stories* | Teks Bab 1–9 identik (hanya berbeda format tanda *bullet* `*` vs `-`) | **Identik** |
| **Dataset Mahasiswa & Tagihan (`mockBillingData.js`)** | 8 item (4 aktif, 4 lunas), Total Tagihan `Rp 17.300.000`, Terbayar `Rp 9.500.000`, Sisa `Rp 7.800.000` | 8 item (4 aktif, 4 lunas), Total Tagihan `Rp 17.300.000`, Terbayar `Rp 9.500.000`, Sisa `Rp 7.800.000` | **Identik** |
| **Urutan Awal Data** | Kronologis lama → baru (`BILL-20251-SPP` lunas di atas, `BILL-20261-*` aktif di bawah) | Prioritas kewajiban (`BILL-20261-*` aktif di atas, `BILL-20252/20251` lunas di bawah) | Diubah (UX) |
| **Kriteria Penerimaan (`docs/ACCEPTANCE_TEST.md`)** | `AC-01` s/d `AC-07` (**7/7 Lulus**) | `AC-01` s/d `AC-07` + `UX-01` & `UX-02` (**9/9 Lulus**) | Diperluas |
| **Skema Database (`database/`)** | Tersedia rancangan MySQL (`schema.sql`, `seed_dummy.sql`, `README.md`) selaras dengan `mockBillingData.js` | Tidak disertakan (fokus pada antarmuka & *UX Engineering*) | Perbedaan Cakupan |
| **Kontrak Instruksi AI** | Tidak ada (hanya PRD fungsional) | `AGENTS.md` (alur kerja & *self-audit*) + `skills/ux-skill.md` (7 Pilar UX Engineering) | **Variabel Perlakuan** |

---

## 2. Perbandingan Metrik Kode & Arsitektur

Angka dihitung langsung dari arsip kode sumber terbaru kedua repository (`infokhs-payment-prd-only` *snapshot* `f22329e8` dan `prd-skill` *snapshot* `72d91cd7`, sebelum penyuntingan ulang berkas dokumentasi *root* ini).

| Metrik Teknis | Repo 1 (`PRD Only`)* | Repo 2 (Awal / sebelum 4.8) | Repo 2 (Pasca-4.8 / *base***) | Dampak Rekayasa |
| :--- | :---: | :---: | :---: | :--- |
| **Jumlah Berkas Total** | **14 file** *(11 awal + 3 `database/`)* | 26 file | **25 file** *(30 file dgn 5 dok. `root`)* | Pemisahan tanggung jawab (*separation of concerns*) jauh lebih granular |
| **Total Baris Kode & Dokumen** | **1.110 baris** *(termasuk `.sql`)* | 2.574 baris | **2.571 baris** *(3.223 baris dgn 5 dok. `root`)* | Penambahan arsitektur *state*, *service*, validasi, A11y, *toast*, dan CSS modular |
| **Berkas CSS (`lines`)** | 1 file (`46` baris) | 4 file (`331` baris) | 4 file (`331` baris) | Dipecah menjadi `tokens`, `layout`, `components`, dan `animations` |
| **Berkas HTML (`lines`)** | 1 file (`323` baris) | 1 file (`90` baris) | 1 file (`90` baris) | HTML menjadi kerangka *mount point* deklaratif (**-72,1%** baris di `index.html`) |
| **Berkas JavaScript (`lines`)** | 6 file (`441` baris) | 15 file (`1.885` baris) | 14 file (`1.811` baris) | Migrasi dari skrip klasik ke **Native ES Modules** (`type="module"`) |
| **Berkas SQL (`lines`)** | 2 file (`110` baris) | — | — | Rancangan basis data MySQL siap integrasi backend di Repo 1 |
| **Berkas Markdown Bawaan (`lines`)** | 4 file (`190` baris)* | 6 file (`268` baris) | 6 file (`339` baris)*** | Penambahan `AGENTS.md`, `skills/ux-skill.md`, & `docs/UX_COMPARISON_BENCHMARK.md` |
| **Manajemen State & Namespace** | Global `window.InfoKHS` (**28 referensi**) | Reactive **Pub/Sub Store** (`js/core/store.js`) | Reactive **Pub/Sub Store** | Tidak mencemari *global scope*; pembaruan UI terpusat lewat `notify()` |
| **CSS Custom Properties (`--*`)** | **0 variabel** | **32 variabel** (`css/tokens.css`) | **32 variabel** | Token warna, jarak, dan tipografi terpusat |
| **Warna `umm.dark` (`tailwind.config`)** | `#660E12` | `#6D0F14` | `#6D0F14` | Penyesuaian token warna aksen tekan (*hover/active*) |
| **Kemunculan `tabular-nums` (kode)** | **0** | **20** | **20** | Digit Rupiah dan NIM sejajar vertikal di seluruh komponen |
| **Atribut `aria-label` (kode)** | **6** *(+1 `aria-labelledby`)* | — | **12** *(+1 `aria-labelledby`)* | Konteks pembaca layar dua kali lebih lengkap pada *checkbox*, filter, input, dan tombol |
| **Sanitasi XSS (`escapeHtml`)** | Tidak ada (`0`) | Ada | Ada (**50 referensi**: 1 def. + 49 pemanggilan) | Mencegah injeksi markup saat menyisipkan data ke `innerHTML` |
| **Lapisan Validasi Terpisah** | Tersebar *inline* di `app.js` / `billingTable.js` | `js/utils/validator.js` (`canSelectBill`, `canProceedToConfirmation`, `canConfirmBankRedirect`, `sanitizeSearchQuery`) | Sama | Aturan bisnis PRD terkumpul di satu modul murni (*single source of truth*) |
| **Immutability Salinan Data** | `structuredClone` | `structuredClone` | `structuredClone` | Sama-sama aman dari mutasi objek *mock database* |

*\*\*Catatan `f22329e8` (Repo 1): `README.md` (121 baris) memuat 14 baris duplikat pada Bab 10 yang sedang dirapikan; bila duplikat dihapus, total menjadi `176` baris `.md` dan `1.096` baris total. Pada `v1.3.4`, kelas `shadow-xs` di `js/components/billingTable.js` baris 70 juga telah diperbaiki menjadi `shadow-sm`.*  
*\*\*\*Catatan Pasca-4.8 (Repo 2): Penghapusan *dead code* `js/components/stepperHeader.js` (74 baris), penggantian kelas Tailwind v4 `shadow-xs` → `shadow-sm` (`billingList.js`, `confirmModal.js`), serta penggantian `bg-umm-maroon-soft` → `bg-umm-light` (`billingList.js` baris 97). Angka `339` baris `.md` bawaan mencakup 6 berkas inti (`AGENTS.md`, `skills/ux-skill.md`, `README.md`, `CHANGELOG.md`, `docs/ACCEPTANCE_TEST.md`, `docs/UX_COMPARISON_BENCHMARK.md`) setelah pembaruan `v2.4.0`.*

### Perbandingan Struktur Modul

```text
Repo 1 (14 file — Global Namespace)          Repo 2 (30 file — Native ES Modules + Spesifikasi)
├── index.html (323 baris monolitik)         ├── index.html (90 baris mount point)
├── css/                                     ├── AGENTS.md
│   └── styles.css                           ├── skills/
├── js/                                      │   └── ux-skill.md
│   ├── app.js                               ├── css/
│   ├── data/mockBillingData.js              │   ├── tokens.css
│   ├── utils/formatter.js                   │   ├── layout.css
│   └── components/                          │   ├── components.css
│       ├── billingTable.js                  │   └── animations.css
│       ├── summaryBar.js                    ├── js/
│       └── confirmModal.js                  │   ├── main.js
├── database/                                │   ├── config/constants.js
│   ├── README.md                            │   ├── data/mockBillingData.js
│   ├── schema.sql                           │   ├── core/ (store, billingService, a11yManager)
│   └── seed_dummy.sql                       │   ├── utils/ (formatter, validator, toast)
├── docs/ACCEPTANCE_TEST.md                  │   └── components/ (navbarHeader, studentTrustCard,
├── CHANGELOG.md                             │                    billingList, summaryDrawer, confirmModal)
└── README.md                                ├── docs/ (ACCEPTANCE_TEST, UX_COMPARISON_BENCHMARK)
                                             ├── ACCEPTANCE-CRITERIA.md   ┐
                                             ├── DESIGN-SYSTEM.md         │ 5 dokumen
                                             ├── INTERACTION-SPEC.md      │ tambahan
                                             ├── UX-SPEC.md               │ v2.4.0
                                             ├── PERBANDINGAN PRD ONLY... ┘
                                             ├── CHANGELOG.md
                                             └── README.md
```

---

## 3. Perbandingan Pengalaman Pengguna (UX) & Interaksi *Side-by-Side*

| Dimensi UX | Repo 1 (`PRD Only` — *Baseline*) | Repo 2 (`PRD + UX Skill`) | Dampak pada Pengguna (Persona Riki) |
| :--- | :--- | :--- | :--- |
| **Header & Kepercayaan Awal (*Trust Header*)** | Badge **`Identitas Pembayar Terdaftar`**; 2 metrik ringkas (`summary-total-unpaid`, `summary-paid-count`). | Badge **`Identitas Pembayar Terverifikasi`**, indikator *navbar* **`Biro Keuangan Terhubung`**, 3 metrik (`Total Sisa Kewajiban`, `Tagihan Aktif`, `Riwayat Lunas`), dan panel *toggle* **`Cara Kerja Proteksi`**. | Membangun kepastian sumber data sejak layar pertama tanpa membanjiri tabel dengan penjelasan keamanan. |
| **Tampilan Nominal Terkunci (`FR-03`, `UI-01`)** | `<input disabled readonly tabindex="-1">` + **ikon SVG gembok berulang** di setiap baris tabel. | `<input disabled readonly tabindex="-1">` dengan `pointer-events: none` **tanpa ikon gembok berulang**; penjelasan dipusatkan satu kali di banner keamanan atas. | Mengurangi kebisingan visual (*visual noise*) pada daftar panjang sambil tetap mempertahankan penguncian penuh. |
| **Pengelompokan & Urutan Tagihan** | **1 tabel datar (`<tbody>`)** — tagihan lunas Sem 5 & 6 muncul di baris atas, tagihan aktif Sem 7 justru di bawah. | Terpisah menjadi **Grup 1: Tagihan Aktif (Sem 7)** di atas dan **Grup 2: Riwayat Tagihan Lunas (Sem 5 & 6)** di bawah yang bisa dilipat (*collapsible accordion*). | Memangkas kebutuhan *scroll* dan beban pemindaian visual (*cognitive load*). |
| **Filter, Pencarian & *Quick Select*** | Filter 3 tombol (`Semua Tagihan`, `Belum Lunas`, `Sudah Lunas (Rp 0)`) + *master checkbox*; **tidak ada** kolom pencarian. | Filter 3 tombol + *master checkbox* + tombol **`Pilih Semua Aktif (4)`** + **kolom pencarian *real-time*** (`Cari SPP, UTS, DPP, HER...`) yang menjaga posisi kursor (`selectionStart`). | Mempercepat penemuan tagihan tertentu tanpa menggulir daftar secara manual. |
| **Label Kategori Dana** | Tidak ada *badge* kategori (`SPP`, `DPP`, `Praktikum`, `HER`); hanya teks `jenisBiaya`. | *Badge* kategori netral warna *slate* (`category-pill`) + kode tagihan `monospace` + nama biaya utuh (`whitespace-normal break-words`). | Memudahkan pembedaan jenis biaya tanpa mengalihkan perhatian dari nominal & status. |
| **Layout Perangkat *Mobile* (`< 768px`)** | **Tidak ada tampilan kartu *mobile***; hanya `overflow-x-auto` pada tabel 7 kolom (*horizontal scroll*). | **Adaptive Hybrid Layout**: tabel 7 kolom pada *desktop* (`≥ 768px`) dan **kartu vertikal** pada *mobile* (`< 768px`). | Menghilangkan kebutuhan geser ke samping saat memilih item pada layar ponsel. |
| **Ringkasan Pembayaran (`UI-03`, `AC-06`)** | Panel `sticky bottom-0` **selalu tampil sejak `0` item dipilih** (menampilkan *placeholder* teks panjang); tanpa rincian kategori. | **Contextual Floating Checkout Bar** (`position: fixed`): tersembunyi saat `0` item dipilih, *slide-up* (`0.28s`) saat `≥ 1` item dipilih, lengkap dengan **subtotal per kategori dana** (`SPP`, `DPP`, `Praktikum`, `HER`) dan chip item utuh. | Layar awal lebih lega dan mahasiswa dapat mencocokkan subtotal kategori sebelum mengklik lanjut. |
| **Kartu Identitas pada Modal Validasi (`UI-04`)** | Menggunakan latar **kuning/amber peringatan** (`bg-amber-50 border-amber-300`) — berpotensi memberi kesan ada masalah pada akun. | Menggunakan **kartu netral *slate* (`bg-slate-50 border-slate-200`) berikon perisai Maroon** (`#8B151B`), diposisikan paling atas dengan **Nama** & **NIM** tebal (`tabular-nums`). | Menekan kecemasan (*User Anxiety*) karena identitas valid tidak lagi diberi kode warna peringatan. |
| **Perilaku Gulir & Fokus Modal** | `body:has(#confirmation-modal:not(.hidden)) { overflow: hidden; }`; tanpa *in-place update*, tanpa `Escape`, tanpa *focus trap*, tanpa pemulihan fokus. | `document.body.style.overflow = 'hidden'`; *in-place DOM update* saat mencentang verifikasi (mencegah *scroll jump*); fokus awal ke tombol tutup; **`Escape`**, ***focus trap* (`Tab`/`Shift+Tab`)**, dan *restore focus*. | Menjaga stabilitas tampilan saat validasi dan memenuhi navigasi ramah *keyboard*. |
| **Umpan Balik Pasca-Konfirmasi (*Out of Scope*)** | Banner `#bank-redirect-banner` statis berisi kalimat ringkasan tanpa kode referensi, waktu validasi, atau fitur salin. | **Tiket Kesiapan Portal Bank** lengkap dengan kode referensi unik (`UMM-KHS-<4 digit akhir NIM>-<4 digit acak>`), stempel waktu validasi, catatan kanal bank mitra (`BNI / BRI / Mandiri / BSI`), dan tombol **Salin Kode** (`navigator.clipboard`). | Memberikan bukti validasi konkret sebelum berpindah ke aplikasi bank eksternal. |
| **Micro-Interactions & Umpan Balik Sistem** | Tanpa *skeleton loader*, tanpa *toast*, tanpa `aria-live`. | *Skeleton shimmer* (`280ms` simulasi GET), *toast* dinamis yang mengikuti posisi *navbar* (`2800ms` *default* / `3500ms` konfirmasi bank), dan pengumuman `#sr-live-announcer` (`aria-live="polite"`). | Umpan balik status lebih terasa dan aksesibel bagi pengguna *screen reader*. |

---

## 4. Bukti Empiris *Usability Testing* (Khusus Repo 2 — Useberry & Worksheet 13)

> **Catatan Metodologis Penting:** Pengujian Useberry (`Bukti_Rekap_Useberry.xlsx`) dan evaluasi *Worksheet 13* (11 Desember 2026) dijalankan **hanya pada prototipe Repo 2 (`prd-skill`)**, bukan dalam skema *A/B testing* terhadap Repo 1. Oleh karena itu, angka di bawah ini berfungsi sebagai **validasi empiris dan temuan iterasi untuk Repo 2**, bukan skor perbandingan kuantitatif langsung antara Repo 1 dan Repo 2.

### 4.1 Ringkasan Statistik Kuantitatif (`n = 6` Responden, `18` Rekaman *Task*)
- **Tingkat Keberhasilan (*Completion Rate*):** **18 / 18 (`100,0%`)**
- **Jalur Penyelesaian (*Path*):** **18 / 18 (`100,0%`) `Indirect`** — seluruh responden berhasil menyelesaikan tugas, namun melewati klik tambahan atau eksplorasi non-linear.
- **Rata-rata Waktu per Rekaman *Task* (`n = 18`):** **34,67 detik** (median **38,00 detik**).
- **Total Waktu Sesi per Responden (Akumulasi 3 *Task*):** rata-rata **104,00 detik**, median **108,70 detik** (tercepat U3 Dito **17,4 detik / 9 klik**; terlama U4 Habibi **169,7 detik / 65 klik**).

| Skenario *Task* | Mean Waktu (dtk) | Median Waktu (dtk) | Min–Max (dtk) | SD Waktu (dtk) | Mean Klik | Median Klik | Min–Max Klik | Total *Error* WS13 (Pengguna Terdampak) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Single Task 1** (Pilih SPP Sem 7 UTS + Praktikum PKPL → Konfirmasi) | **28,72** | 35,65 | 5,0–48,4 | 17,33 | **3,67** | 3,0 | 3–5 | **4** (2/6 pengguna; SD `1,03`) |
| **Single Task 2** (Cek SPP Sem 6 lunas → Sembunyikan Riwayat Lunas) | **38,35** | 49,20 | 1,9–63,9 | 27,93 | **7,83** | 3,0 | 1–20 | **41** (3/6 pengguna; *outlier* U4=`19`, U5=`18`) |
| **Single Task 3** (Pilih 1 tagihan aktif → Terbitkan & salin kode referensi) | **36,93** | 38,75 | 10,5–74,9 | 23,74 | **11,67** | 6,5 | 3–40 | **52** (5/6 pengguna; *outlier* U4=`37`) |

### 4.2 Total Waktu & Klik per Responden

| User ID | Nama | Task 1 (dtk / klik) | Task 2 (dtk / klik) | Task 3 (dtk / klik) | Total Sesi (dtk / klik) |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **U1** | Sephia | 48,4 / 3 | 5,5 / 1 | 38,0 / 8 | **91,9 / 12** |
| **U2** | Azka | 38,0 / 5 | 41,5 / 1 | 46,0 / 5 | **125,5 / 11** |
| **U3** | Dito | 5,0 / 3 | 1,9 / 1 | 10,5 / 5 | **17,4 / 9** |
| **U4** | Habibi | 34,4 / 5 | 60,4 / 20 | 74,9 / 40 | **169,7 / 65** |
| **U5** | Syafilla | 9,6 / 3 | 63,9 / 19 | 12,7 / 3 | **86,2 / 25** |
| **U6** | Naoval | 36,9 / 3 | 56,9 / 5 | 39,5 / 9 | **133,3 / 17** |

### 4.3 Pelajaran Kritis: `PRD + UX Skill` Tidak Otomatis Bebas Friksi UX
Pengujian membuktikan bahwa meskipun prinsip `ux-skill.md` berhasil mencapai *completion rate* 100%, masih muncul **5 temuan *usability*** yang tercatat di Worksheet 13:

| Prioritas Masalah (WS13) | Frekuensi | *Severity* (1–5) | Prioritas | Penyebab di Implementasi Repo 2 |
| :--- | :---: | :---: | :---: | :--- |
| Kartu ringkasan atas (**`Tagihan Aktif — 4 Item`**) menyerupai kartu *clickable*, memicu salah klik | **5/6** | 3 | **Medium** | Gaya kotak ber-border dan aksen warna di `studentTrustCard.js` memberi *false affordance* seolah berfungsi sebagai filter |
| Kepadatan teks (*visual clutter*) & seluruh daftar berada dalam satu halaman panjang | **4/6** | 3 | **Medium** | Dito (U3) & Naoval (U6) menilai teks terlalu ramai sehingga mengalihkan fokus dari tujuan utama |
| Tombol **`Sembunyikan ^`** pada Riwayat Lunas kurang menonjol (*low affordance*) | **3/6** | 3 | **Medium** | Syafilla (U5), Habibi (U4), & Naoval (U6) salah mengklik badge hijau `LUNAS`, tajuk kiri, atau baris item sebelum menemukan tombol kanan |
| *Floating checkout bar* tetap tampil saat tiket kode referensi muncul | **1/6** | 2 | **Low** | **`completeCheckout()` di `js/core/store.js` tidak mengosongkan `selectedBillIds`**, sehingga *drawer* bawah tetap terbuka dan membuat Naoval (U6) ragu apakah konfirmasi sudah selesai |
| Beberapa tombol / sisi kanan kontainer sedikit terpotong di *viewport* tertentu | **1/6** | 2 | **Low** | Dikeluhkan Azka (U2) pada aspek tampilan layar sempit / *mobile* |

---

## 5. Audit Jujur: Koreksi Dokumen Lama & Status Temuan Teknis

### 5.1 Koreksi atas `docs/UX_COMPARISON_BENCHMARK.md` Lama
1. **Nama repositori:** Dokumen lama menulis `infokhs-payment-prd-ux-skill`; nama aktual repository GitHub adalah **`dhiooo/prd-skill`**.
2. **Jumlah berkas:** Dokumen lama menulis `"25+ file"`; hitungan eksak arsip awal adalah **26 file**, menjadi **25 file kode/dokumen bawaan** pasca-penghapusan `stepperHeader.js`, dan **30 file total** setelah penambahan 5 dokumen spesifikasi di *root* pada `v2.4.0`.
3. **Tautan Repo 1:** Dokumen lama belum mencantumkan URL Vercel dan GitHub Pages milik Repo 1 (`infokhs-payment-prd-only`).
4. **Klaim *badge* kategori:** Dokumen lama menyebut `SPP, DPP, Praktikum` saja; di `js/config/constants.js` terdapat 4 kategori termasuk **`HER / Perbaikan`**.

### 5.2 Perbaikan yang Sudah Selesai pada `v2.4.0`
1. **Token `bg-umm-maroon-soft` → `bg-umm-light` (`js/components/billingList.js` baris 97):** Warna latar kartu *mobile* terpilih kini sudah terdaftar di `tailwind.config` `index.html`.
2. **Kompatibilitas bayangan Tailwind v3 (`shadow-xs` → `shadow-sm`):** Telah diperbaiki di Repo 2 (`billingList.js`, `confirmModal.js`) maupun Repo 1 (`billingTable.js` baris 70).
3. **Sinkronisasi `docs/ACCEPTANCE_TEST.md`:** Deskripsi **`AC-02`** tidak lagi menyebut ikon gembok berulang di setiap baris (sudah sesuai implementasi Repo 2) dan kriteria **`UX-02`** telah ditambahkan (total **9/9 Lulus**).
4. **Pembersihan `js/components/stepperHeader.js`:** Berkas komponen *dead code* (74 baris) telah dihapus.

### 5.3 Celah Teknis & Konsistensi yang Masih Tersisa (Backlog `v2.5.0` / `v3.0.0`)
1. **Sisa referensi *stepper* di luar komponen:** Meski `stepperHeader.js` sudah dihapus, `WORKFLOW_STEPS` (`js/config/constants.js`) dan properti `currentStep` (`js/core/store.js`) masih tersisa sebagai *unused state*.
2. **Kontekstualitas *UI* & aksesibilitas minor:**
   - Tombol `Pilih Semua Aktif (4)` (`js/components/billingList.js` baris 236) tetap tampil saat filter berpindah ke tab **Sudah Lunas (Rp 0)**.
   - Status tagihan belum lunas berbeda label antara *desktop* (**`BELUM LUNAS`**, baris 51) dan *mobile* (**`AKTIF`**, baris 134).
   - Tabel *desktop* **Riwayat Tagihan Lunas** (`js/components/billingList.js` baris 337) belum memiliki elemen `<thead>` sendiri.
   - `sanitizeSearchQuery()` (`js/utils/validator.js`) menjalankan `.trim()` setiap event `input` (dapat memotong spasi sementara saat mengetik 2 kata).
   - `@media (prefers-reduced-motion: reduce)` baru mencakup `.sticky-checkout-drawer` (`css/layout.css`), belum *keyframe* di `css/animations.css`.
   - Skrip eksternal `useberryScript.js` masih terpasang di `index.html` baris 88.
   - Catatan kontras & tipografi dari `DESIGN-SYSTEM.md`: teks putih di atas `emerald-600` (`3,77:1`), `--color-text-muted` langsung di atas `#F1F5F9` (`4,34:1`), serta pemuatan *font* `Inter` yang belum ditautkan secara eksplisit di `index.html`.

---

## 6. Kesimpulan & Rekomendasi Iterasi (`v2.5.0` / `v3.0.0` Mendatang)

**Ringkasan Dampak `PRD + UX Skill`:** Penambahan `AGENTS.md` dan `skills/ux-skill.md` menghasilkan lonjakan nyata pada **arsitektur perangkat lunak** (*ES Modules*, *Pub/Sub Store*, 32 *CSS token*, sanitasi `escapeHtml`), **pengalaman responsif dan aksesibilitas** (kartu *mobile*, `tabular-nums`, `Escape`, *focus trap*, `aria-live`), serta **pengurangan kecemasan finansial** (*contextual floating drawer*, kartu identitas netral, tiket kode referensi). Di sisi lain, hasil *Usability Testing* menunjukkan bahwa **pedoman UX berbasis AI tetap harus divalidasi dengan pengguna nyata**, karena masalah seperti *false affordance* kartu metrik dan *drawer* yang masih terbuka pasca-konfirmasi baru terungkap saat uji Useberry.

**Rekomendasi Perbaikan Prioritas Tinggi untuk Iterasi Berikutnya:**
1. Kosongkan `selectedBillIds` (atau sembunyikan `summaryDrawer`) di dalam `completeCheckout()` agar pengguna langsung yakin konfirmasi selesai saat tiket referensi tampil.
2. Kurangi kesan *clickable* pada kartu metrik `Tagihan Aktif` (atau jadikan benar-benar berfungsi sebagai pintasan filter `Belum Lunas`).
3. Tingkatkan kontras dan *affordance* tombol **`Sembunyikan ^`** pada bagian Riwayat Tagihan Lunas agar lebih mudah dikenali.
4. Ringkas kepadatan teks deskriptif (*microcopy*) pada kartu atas dan *toolbar* tagihan sesuai masukan responden U3 (Dito) dan U6 (Naoval).
5. Bereskan daftar backlog teknis di Bab 5.3 (hapus `WORKFLOW_STEPS`/`currentStep`, selaraskan label `BELUM LUNAS`/`AKTIF`, tambah `<thead>` pada Riwayat Lunas, perbaiki `.trim()` pada pencarian *real-time*, terapkan `prefers-reduced-motion` menyeluruh, serta evaluasi pencopotan `useberryScript.js` pasca-riset).