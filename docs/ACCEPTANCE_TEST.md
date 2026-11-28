# Acceptance Criteria & UX Skill Verification Matrix

Dokumen ini mencatat hasil pengujian fungsional dan audit kualitas UX pada prototipe **Info KHS Payment (Versi PRD + UX Skill)** terhadap `AC-01` s/d `AC-07` pada `README.md` serta 7 Pilar pada `skills/ux-skill.md`.

| ID | Kriteria Penerimaan & Standar UX | Skenario & Bukti Implementasi | Status |
| :--- | :--- | :--- | :---: |
| **AC-01** | Pengguna dapat mencentang lebih dari satu tagihan dan melihat total harga ter-*update* seketika. | Mencentang item `SPP Semester 7 - UTS` dan `DPP` melalui `billingList.js`; `store.js` memperbarui `summaryDrawer.js` (termasuk rincian per kategori dana) dalam `< 16ms` tanpa *reload*. | ✅ Lulus |
| **AC-02** | Pengguna tidak dapat mengklik, mengedit, atau menghapus angka nominal pada tagihan aktif. | Kolom nominal di *desktop* maupun kartu *mobile* menggunakan `<input disabled readonly tabindex="-1">` dengan `pointer-events: none`, font `tabular-nums`, dan ikon gembok. | ✅ Lulus |
| **AC-03** | Baris tagihan dengan kekurangan Rp0 dipastikan tidak memiliki elemen interaktif aktif. | Item bersisa `Rp 0` dirender tanpa elemen `<input type="checkbox">`, dikelompokkan dalam bagian *Riwayat Tagihan Lunas* yang diredupkan (*dimmed*), serta berlabel hijau **LUNAS**. | ✅ Lulus |
| **AC-04** | Layar konfirmasi akhir menampilkan rincian Nama, NIM, dan daftar tagihan akurat sebelum lanjut ke bank. | Mengklik `Lanjut Konfirmasi` membuka `confirmModal.js` yang menempatkan kartu validasi **Nama** dan **NIM** tebal di posisi teratas beserta daftar rincian biaya dan total akhir. | ✅ Lulus |
| **AC-05** | Seluruh label jenis biaya ("UTS", "UAS", "HER") tampil utuh tanpa terpotong di semua panel. | Seluruh teks biaya menggunakan `whitespace-normal break-words` tanpa pemotongan (`ellipsis`) pada tabel, kartu *mobile*, *sticky drawer*, modal konfirmasi, maupun tiket akhir. | ✅ Lulus |
| **AC-06** | Panel ringkasan pembayaran tetap mengambang (*sticky*) saat tabel utama di-*scroll*. | Komponen `#sticky-checkout-bar` menggunakan `position: sticky; bottom: 0` dengan elevasi bayangan tinggi sehingga selalu terlihat saat daftar tagihan digulir. | ✅ Lulus |
| **AC-07** | Tombol aksi utama terkunci (*disabled*) pada *boundary state* (0 item dipilih / belum centang validasi). | Divalidasi oleh `js/utils/validator.js`: tombol `Lanjut Konfirmasi` terkunci saat `selectedBillIds.size === 0`, dan `Lanjut ke Portal Bank` terkunci sebelum kotak validasi identitas dicentang. | ✅ Lulus |
| **UX-01** | *Adaptive Mobile Layout* & *Keyboard Accessibility*. | Pada lebar layar `375px`, daftar tagihan beralih ke kartu vertikal tanpa *horizontal scroll*; tombol `Esc` menutup modal dengan aman dan `aria-live` mengumumkan perubahan total. | ✅ Lulus |
