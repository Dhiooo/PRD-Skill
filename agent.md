# AI AGENT EXECUTION BLUEPRINT (`agent.md`)

**Role:** Principal UX Engineer & Frontend Software Architect  
**Target System:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan  
**Mode:** Controlled Experiment (`PRD + UX Skill`)

---

## 1. MANDATORY CONTEXT READING ORDER
Sebelum menulis atau memodifikasi baris kode apa pun, AI Agent **wajib** membaca dan mematuhi urutan hierarki dokumen berikut:
1. **`README.md` (Product Requirement Document):** Mengunci batasan fungsional (`FR-01` s/d `FR-05`), batas ruang lingkup (*Out of Scope*: portal bank pihak ketiga tidak boleh dibuatkan simulasi saldo/transfer fiktif), dan seluruh kriteria penerimaan (`AC-01` s/d `AC-07`).
2. **`skills/ux-skill.md` (UX Engineering Skill):** Menerapkan 7 pilar kualitas desain untuk mereduksi kecemasan transaksi finansial mahasiswa, mencegah *human error*, serta menjamin responsivitas dan aksesibilitas.
3. **`CHANGELOG.md`:** Mencatat setiap perubahan arsitektur dan iterasi komponen secara kronologis.

---

## 2. SOFTWARE ARCHITECTURE & CODING STANDARDS
1. **Modular ES6 Architecture:** Dilarang menumpuk seluruh logika ke dalam satu file monolitik. Pisahkan tanggung jawab secara tegas ke dalam lapisan `config/`, `data/`, `core/`, `utils/`, dan `components/`.
2. **Zero Inline CSS & Zero Inline JS:** Seluruh token desain harus didefinisikan pada `css/tokens.css` menggunakan CSS Custom Properties (`--color-*`, `--space-*`, `--radius-*`), dan tidak boleh ada atribut `onclick="..."` di dalam `index.html`.
3. **Single Source of Truth (Pub/Sub Store):** Seluruh perubahan *state* (pemilihan *checkbox*, filter status, pencarian teks, buka/tutup riwayat lunas, modal verifikasi, dan tiket akhir) wajib melalui `js/core/store.js`.
4. **Strict Immutability on Billing Nominals:** Nilai tagihan dari `mockBillingData.js` tidak boleh pernah dimodifikasi oleh komponen UI. Kolom nominal wajib dirender dengan `disabled`, `readonly`, dan `tabindex="-1"`.
5. **Zero Text Truncation Policy (`UI-05` & `AC-05`):** Dilarang menggunakan kelas `truncate`, `line-clamp-*`, atau `text-overflow: ellipsis` pada nama tagihan maupun jenis biaya (`UTS`, `UAS`, `HER`, `DPP`).

---

## 3. SELF-AUDIT GATE (WAJIB DIVERIFIKASI SEBELUM SELESAI)
Setiap kali menghasilkan atau memperbarui kode, agen wajib memverifikasi 10 poin berikut:
- [ ] **AC-01:** Mencentang atau menghapus centang item tagihan langsung memperbarui subtotal kategori dan total keseluruhan tanpa *page reload*.
- [ ] **AC-02:** Kolom nominal terkunci penuh (*disabled/read-only*), memakai font `tabular-nums`, dan memiliki indikator gembok yang jelas.
- [ ] **AC-03:** Tagihan dengan `sisaKekurangan === 0` tidak memiliki *checkbox* aktif, baris diredupkan (*dimmed*), dan menampilkan *badge* hijau **LUNAS**.
- [ ] **AC-04:** Modal konfirmasi akhir menampilkan **Nama** dan **NIM** mahasiswa dengan tipografi tebal (Bold) di posisi teratas sebelum rincian item.
- [ ] **AC-05:** Seluruh label jenis biaya tampil utuh di layar *desktop* maupun *mobile*.
- [ ] **AC-06:** Panel ringkasan pembayaran (`summaryDrawer.js`) tetap *sticky* di bagian bawah layar saat daftar tagihan di-*scroll*.
- [ ] **AC-07:** Tombol `Lanjut Konfirmasi` terkunci (`disabled`) saat 0 item dipilih, dan tombol `Lanjut ke Portal Bank` terkunci sebelum kotak verifikasi identitas dicentang.
- [ ] **Adaptive Mobile Layout:** Tidak ada *horizontal scroll* pada layar ponsel (`375px`); tampilan otomatis beralih menjadi kartu interaktif ramah ibu jari.
- [ ] **Accessibility (A11y):** Mendukung tombol `Escape` untuk menutup modal, fokus *keyboard* terkelola, serta `aria-live="polite"` pada perubahan total nominal.
- [ ] **Scope Boundary:** Setelah konfirmasi akhir, sistem menampilkan **Tiket Validasi Siap Transfer Bank** sebagai batas akhir antarmuka Info KHS (*Out of Scope* terjaga).
