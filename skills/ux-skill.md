# UX ENGINEERING SKILL: ACADEMIC FINANCIAL CHECKOUT (`ux-skill.md`)

**Skill ID:** `academic-fintech-ux-v2`  
**Domain:** Sistem Informasi Keuangan Mahasiswa (Info KHS UMM)  
**Objective:** Mengubah pengalaman pembayaran tagihan akademik dari proses yang memicu kecemasan (*high-anxiety manual flow*) menjadi alur transaksi yang transparan, terstruktur, bebas salah ketik, dan nyaman di semua ukuran layar.

---

## PILAR 1: FINANCIAL TRUST & ANXIETY-REDUCTION ARCHITECTURE
Mahasiswa sering merasa was-was saat membayar uang kuliah dalam jumlah jutaan rupiah. Antarmuka harus membangun rasa aman sejak detik pertama:
1. **Contextual Floating Checkout Bar (`summaryDrawer.js`):** Sembunyikan panel ringkasan saat belum ada tagihan dipilih (`0 item`) agar area daftar tagihan tetap lega, lalu munculkan secara otomatis di bagian bawah layar (`position: fixed`) dengan animasi *slide-up* begitu minimal 1 tagihan dicentang.
2. **Verified Data Provenance:** Tampilkan status koneksi terverifikasi dengan Biro Keuangan UMM serta banner jaminan keamanan yang menjelaskan bahwa nominal ditarik langsung dari server (*read-only*).
3. **Post-Confirmation Readiness Ticket:** Setelah pengguna memvalidasi identitas pada modal akhir, berikan tiket ringkasan transaksi lengkap dengan **Kode Referensi Unik**, waktu validasi, rincian item, dan tombol salin kode sebelum pengguna berpindah ke aplikasi bank.

## PILAR 2: INFORMATION ARCHITECTURE & COGNITIVE LOAD REDUCTION
Jangan mencampur riwayat pembayaran masa lalu dengan kewajiban semester berjalan dalam satu daftar datar yang panjang:
1. **Semester-Based Grouping:** Kelompokkan tagihan secara hierarkis ke dalam bagian **Tagihan Aktif (Semester Berjalan)** di bagian atas dan **Riwayat Tagihan Lunas (Rp 0)** di bagian bawah.
2. **Collapsible Paid History:** Sediakan kontrol lipat (*accordion toggle*) pada kelompok tagihan lunas agar fokus visual mahasiswa langsung tertuju pada tagihan yang perlu dilunasi, tanpa menghilangkan akses untuk mengecek riwayat lunas kapan saja.
3. **Instant Search & Status Filter:** Sediakan pencarian *real-time* berdasarkan nama biaya/periode serta tombol filter (`Semua`, `Belum Lunas`, `Sudah Lunas`).

## PILAR 3: ADAPTIVE HYBRID LAYOUT (DESKTOP TABLE + MOBILE CARD VIEW)
Tabel keuangan 7 kolom memaksa pengguna ponsel melakukan *horizontal scroll* yang rawan salah sentuh:
1. **Desktop Viewport (>= 768px):** Gunakan tabel data terstruktur dengan kolom sejajar, area klik baris yang luas, dan pemisahan visual yang tegas antar kolom.
2. **Mobile Viewport (< 768px):** Sembunyikan tabel dan render **Kartu Tagihan Interaktif** dengan target sentuh (*touch target*) minimal `44x44px`, menampilkan *checkbox*, periode, badge kategori (`SPP`, `DPP`, `PRAKTIKUM`, `HER`), judul biaya utuh, dan kotak nominal terkunci di bagian bawah kartu.

## PILAR 4: DESIGN TOKENS & TYPOGRAPHIC PRECISION (`css/tokens.css`)
1. **Tabular Numerals (`font-variant-numeric: tabular-nums`):** Wajib diterapkan pada seluruh angka mata uang Rupiah dan NIM agar digit satuan hingga jutaan sejajar lurus secara vertikal saat dibandingkan.
2. **Disciplined Semantic Color Palette (WCAG AA Contrast >= 4.5:1):**
   - **Primary Brand (`#8B151B` Maroon UMM):** Identitas institusi, elemen terpilih, dan tombol aksi utama.
   - **Verified / Paid (`#047857` Emerald):** Status `LUNAS`, koneksi terverifikasi, dan konfirmasi tiket siap bank.
   - **Warning / Identity Highlight (`#B45309` / `#FFFBEB` Amber):** Kotak validasi identitas mahasiswa dan status `BELUM LUNAS`.
   - **Locked / Read-Only (`#F1F5F9` Slate):** Latar belakang kolom nominal terkunci.

## PILAR 5: MICRO-INTERACTIONS & TACTILE FEEDBACK
1. **Skeleton Loading State:** Tampilkan kerangka *shimmer* singkat saat inisialisasi pengambilan data agar transisi halaman terasa halus dan responsif.
2. **Contextual Toast Feedback (`toast.js`):** Berikan notifikasi ringan di sudut layar saat pengguna memilih semua tagihan aktif, membatalkan seluruh pilihan, atau menyalin kode referensi tiket.
3. **Subtle State Transitions & In-Place Modal Updates:** Berikan perubahan warna latar dan tepi kartu/baris secara halus (`150ms ease`) saat tagihan dicentang, serta perbarui status validasi modal secara *in-place* agar posisi *scroll* dialog tidak melompat ke atas saat pengguna mencentang pernyataan identitas.

## PILAR 6: MULTI-LAYER ERROR PREVENTION
1. **Hard-Locked Nominals (`FR-03`, `UI-01`):** Kombinasikan atribut HTML `disabled` dan `readonly`, ikon gembok visual, serta `pointer-events: none` agar nominal mustahil diubah.
2. **Zero-Balance Exclusion (`FR-04`, `AC-03`):** Pastikan item dengan sisa `Rp 0` tidak memiliki elemen input/checkbox di dalam DOM dan tidak bereaksi terhadap klik baris.
3. **Two-Step Confirmation Guard (`FR-05`, `UI-04`, `AC-07`):** Pada modal konfirmasi, tempatkan identitas **Nama** dan **NIM** dengan font tebal di posisi paling atas, tampilkan rincian biaya per item tanpa pemotongan teks (`UI-05`), dan kunci tombol akhir hingga pengguna mencentang pernyataan verifikasi identitas.

## PILAR 7: ACCESSIBILITY (A11Y) & KEYBOARD-FIRST NAVIGATION
1. **Screen Reader Live Announcements:** Gunakan `aria-live="polite"` pada ringkasan total pembayaran sehingga perubahan nominal langsung diumumkan oleh pembaca layar.
2. **Keyboard Modal Governance:** Tombol `Escape` wajib menutup modal konfirmasi dan mengembalikan fokus ke tombol pemicu sebelumnya, sementara tombol `Tab` terjaga di dalam modal (*focus trap*) selama modal terbuka.
3. **Explicit ARIA Labels:** Setiap *checkbox* tagihan wajib memiliki `aria-label` deskriptif yang memuat nama biaya dan nominalnya.