# AI AGENT EXECUTION BLUEPRINT (`AGENTS.md`)

**Role:** Principal UX Engineer & Frontend Software Architect  
**Target System:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan  
**Mode:** Controlled Experiment (`PRD + UX Skill`)

---

## 1. MANDATORY CONTEXT READING ORDER
Sebelum menulis atau memodifikasi baris kode apa pun, AI Agent **wajib** membaca dan mematuhi urutan hierarki dokumen berikut:
1. **`README.md` (Product Requirement Document):** Mengunci batasan fungsional (`FR-01` s/d `FR-05`), batas ruang lingkup (*Out of Scope*: portal bank pihak ketiga tidak boleh dibuatkan simulasi saldo/transfer fiktif), dan kriteria penerimaan (`AC-01` s/d `AC-07`).
2. **`ACCEPTANCE-CRITERIA.md`:** Acuan formal skenario *Given–When–Then* dan *boundary state* untuk `AC-01` s/d `AC-07`, `UX-01`, dan `UX-02`.
3. **`UX-SPEC.md` & `skills/ux-skill.md`:** Spesifikasi pengalaman pengguna dan 7 Pilar UX Engineering untuk mereduksi kecemasan transaksi finansial mahasiswa, mencegah *human error*, serta menjamin responsivitas dan aksesibilitas.
4. **`DESIGN-SYSTEM.md`:** Standar token warna, tipografi `tabular-nums`, elevasi, *badge* kategori netral, dan pola tata letak *desktop* vs *mobile*.
5. **`INTERACTION-SPEC.md`:** Kontrak perilaku mikro-interaksi, animasi, umpan balik *toast*, manajemen modal, serta aksesibilitas *keyboard* dan *screen reader*.
6. **`CHANGELOG.md`:** Catatan kronologis setiap perubahan arsitektur dan iterasi komponen.

---

## 2. SOFTWARE ARCHITECTURE & CODING STANDARDS
1. **Modular ES6 Architecture:** Dilarang menumpuk seluruh logika ke dalam satu file monolitik. Pisahkan tanggung jawab secara tegas ke dalam lapisan `js/config/`, `js/data/`, `js/core/`, `js/utils/`, dan `js/components/`.
2. **Design Tokens & Clean HTML:** Seluruh token desain didefinisikan pada `css/tokens.css` menggunakan CSS Custom Properties (`--color-*`, `--font-*`, `--radius-*`, `--shadow-*`). Dilarang menggunakan atribut *event handler* *inline* (seperti `onclick="..."`) maupun atribut `style="..."` statis pada `index.html`. Pengecualian teknis terbatas pada blok konfigurasi `tailwind.config` di `index.html` serta pembaruan `element.style` dinamis di JavaScript (`main.js` untuk posisi *toast*, `confirmModal.js` untuk *scroll lock* `body`, dan `toast.js` untuk transisi keluar).
3. **Single Source of Truth (Pub/Sub Store):** Seluruh perubahan *state* (pemilihan *checkbox*, filter status, pencarian teks, buka/tutup riwayat lunas, catatan keamanan, modal verifikasi, dan tiket akhir) wajib melalui `js/core/store.js`.
4. **Strict Immutability on Billing Nominals:** Nilai tagihan dari `mockBillingData.js` tidak boleh dimodifikasi oleh komponen UI. Kolom nominal wajib dirender dengan `disabled`, `readonly`, dan `tabindex="-1"`, sementara penjelasan proteksi berikon gembok cukup tampil satu kali pada banner `studentTrustCard.js` agar baris tabel tetap bersih.
5. **Zero Text Truncation Policy (`UI-05` & `AC-05`):** Dilarang menggunakan kelas `truncate`, `line-clamp-*`, atau `text-overflow: ellipsis` pada nama tagihan maupun jenis biaya (`UTS`, `UAS`, `HER`, `DPP`).

---

## 3. SELF-AUDIT GATE (TERVERIFIKASI TERHADAP KODE)
Setiap kali menghasilkan atau memperbarui kode, agen wajib memverifikasi 10 poin berikut (centang saat ini merujuk pada inspeksi kode sumber sebelum pengujian akhir di *browser*):
- [x] **AC-01:** Mencentang atau menghapus centang item tagihan langsung memperbarui subtotal kategori dan total keseluruhan melalui `store.js` tanpa *page reload*.
- [x] **AC-02:** Kolom nominal terkunci penuh (`disabled`, `readonly`, `tabindex="-1"`, `pointer-events: none`), memakai font `tabular-nums`, dan penjelasan proteksi berikon gembok tersedia terpusat pada `studentTrustCard.js`.
- [x] **AC-03:** Tagihan dengan `sisaKekurangan === 0` tidak memiliki *checkbox* aktif, baris diredupkan (*dimmed*), dan menampilkan *badge* hijau **LUNAS**.
- [x] **AC-04:** Modal konfirmasi akhir (`confirmModal.js`) menampilkan **Nama** dan **NIM** mahasiswa dengan tipografi tebal di dalam kartu identitas netral pada posisi teratas sebelum rincian item.
- [x] **AC-05:** Seluruh label jenis biaya tampil utuh (`whitespace-normal break-words`) di layar *desktop* maupun *mobile*.
- [x] **AC-06:** Panel ringkasan pembayaran (`.sticky-checkout-drawer` di `summaryDrawer.js` & `css/layout.css`, `position: fixed; bottom: 0`) otomatis muncul saat `>= 1` item dipilih dan tetap terlihat saat daftar tagihan di-*scroll*.
- [x] **AC-07:** Saat 0 item dipilih, *floating drawer* disembunyikan (`aria-hidden="true"`) dan tombol `Lanjut Konfirmasi` berstatus `disabled`; tombol `Lanjut ke Portal Bank` terkunci (`disabled`) sebelum `#modal-verify-identity-checkbox` dicentang.
- [x] **Adaptive Mobile Layout:** Di bawah *breakpoint* `768px` (termasuk `375px`), daftar tagihan beralih menjadi kartu vertikal (`.mobile-cards-wrapper`) tanpa *horizontal scroll* pada daftar tagihan.
- [x] **Accessibility (A11y) & Scroll Lock:** Mendukung tombol `Escape` untuk menutup modal, *focus trap* (`Tab`/`Shift+Tab`), pengumuman `#sr-live-announcer` dan `aria-live="polite"` pada total nominal, serta penguncian guliran latar (`document.body.style.overflow = 'hidden'` + `overscroll-contain`).
- [x] **Scope Boundary:** Setelah konfirmasi akhir, sistem menampilkan **Tiket Pembayaran Siap Diteruskan ke Bank Mitra UMM** sebagai batas akhir antarmuka Info KHS (*Out of Scope* terjaga).