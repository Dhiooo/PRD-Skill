# INTERACTION SPECIFICATION (`INTERACTION-SPEC.md`)

**Proyek:** Info KHS UMM — Multi-Selection & Checkout Pembayaran Tagihan (Versi PRD + UX Skill)  
**Sumber Implementasi:** `js/main.js`, `js/core/store.js`, `js/core/billingService.js`, `js/core/a11yManager.js`, `js/utils/toast.js`, `js/components/*.js`, `css/animations.css`, `css/layout.css`, `css/components.css`  
**Acuan UX & Kriteria:** [`skills/ux-skill.md`](skills/ux-skill.md) (Pilar 5 & 7), [`ACCEPTANCE-CRITERIA.md`](ACCEPTANCE-CRITERIA.md)

Dokumen ini mendefinisikan pola interaksi **pemicu (*trigger*) → perubahan *state* → umpan balik visual/animasi → aksesibilitas & kondisi batas (*edge case*)** di seluruh alur aplikasi.

---

## 1. Alur Inisialisasi & Loading State
| Tahap | Pemicu / Kondisi | Perilaku & Transisi Visual | Komponen / File |
| :--- | :--- | :--- | :--- |
| **Bootstrap Awal** | Event `DOMContentLoaded` | Mengaktifkan listener *keyboard* (`initA11yListeners()`), menyinkronkan posisi `#toast-container` saat `scroll`/`resize` (`{ passive: true }`), lalu merender *navbar* dan kerangka `#loading-skeleton`. | `js/main.js` |
| **Skeleton Loading** | `state.isLoading === true` | `#loading-skeleton` tampil dengan animasi `.skeleton-shimmer` (`shimmerPulse`, `1.4s ease-in-out infinite`) sementara `#app-content` disembunyikan. | `index.html`, `css/animations.css` |
| **Data Siap** | `fetchStudentBillingData()` selesai setelah simulasi `280ms` (`setTimeout`) | Memanggil `setInitialData(payload)` dengan salinan `structuredClone(MOCK_STUDENT_BILLING_DATA)`, menyembunyikan `#loading-skeleton`, dan menampilkan `#app-content`. | `js/core/billingService.js`, `js/core/store.js` |

---

## 2. Interaksi Daftar Tagihan (`billingList.js` & `studentTrustCard.js`)
| Elemen / Pemicu | Perubahan *State* (`store.js`) | Umpan Balik Visual & *Screen Reader* | Kondisi Batas / *Edge Case* |
| :--- | :--- | :--- | :--- |
| **Klik *checkbox* `.bill-item-checkbox` atau klik baris/kartu `[data-row-bill-id]`** | `toggleBill(billId)` (nilai `forceState` saat dari *checkbox*) | Warna baris berubah ke `.bill-row-selected` (transisi `background-color 0.15s ease, border-color 0.15s ease`). `#sr-live-announcer` membacakan `"{jenisBiaya} dipilih."` atau `"batal dipilih."`. | Klik langsung pada elemen `.bill-item-checkbox` diabaikan oleh listener baris agar tidak terjadi *double toggle*. Baris lunas (`data-is-paid="true"`) tidak memasang listener klik dan `canSelectBill()` menolak `sisaKekurangan <= 0`. |
| **Kolom nominal `.locked-nominal-field`** | Tidak ada | Tidak ada perubahan visual atau fokus (`disabled`, `readonly`, `tabindex="-1"`, `pointer-events: none`, `user-select: none`, `cursor: not-allowed`). | Nominal tidak dapat diedit lewat klik, *tab*, maupun papan ketik (`AC-02`). |
| **`#master-select-all-checkbox` & `#quick-select-all-btn`** | `selectAllActive()` atau `clearSelection()` | *Master checkbox* menampilkan status `indeterminate` bila sebagian item aktif terpilih (`0 < selectedActiveCount < allUnpaidBills.length`). Memunculkan *toast* `info` berisi jumlah tagihan terpilih atau pesan pembatalan. | Jika `allUnpaidBills.length === 0`, *master checkbox* berstatus `disabled` dan tombol *quick select* tidak dirender. |
| **Tombol filter `.filter-pill-btn`** | `setFilter('all' \| 'unpaid' \| 'paid')` | Tombol aktif mendapat warna `bg-umm-maroon text-white`. Jika memilih `'paid'`, `isPaidHistoryExpanded` otomatis diset `true`. | Jika hasil filter/pencarian kosong (`totalFilteredCount === 0`), tampil pesan kosong beserta tombol `#reset-filter-search-btn`. |
| **Input pencarian `#bill-search-input`** | `setSearchQuery(rawValue)` | Daftar tagihan terfilter *real-time* berdasarkan `jenisBiaya`, `periode`, atau `kodeTagihan`. Fokus dan posisi kursor (`selectionStart`) dipulihkan setelah render ulang. | `sanitizeSearchQuery()` memangkas spasi tepi (`.trim()`) dan membatasi input maksimal `60` karakter. |
| **Tombol lipat `#toggle-paid-history-btn`** | `togglePaidHistory()` | Mengubah atribut `aria-expanded`, memutar ikon panah (`rotate-180`), serta menampilkan/menyembunyikan blok *Riwayat Tagihan Lunas*. | Status *expanded* tetap aktif saat *tab* `'paid'` dipilih. |
| **Tombol `#toggle-security-note-btn`** | `toggleSecurityNote()` | Menampilkan atau menyembunyikan panel penjelasan 3 poin proteksi nominal pada `studentTrustCard.js`. | Default tertutup (`isSecurityNoteExpanded: false`) agar header awal tetap ringkas. |

---

## 3. Floating Checkout Summary Drawer (`summaryDrawer.js`)
| Kondisi / Pemicu | Perubahan *State* / DOM | Animasi & Umpan Balik |
| :--- | :--- | :--- |
| **`0` item dipilih (awal)** | `#summary-drawer-root` kosong. | Tidak ada panel bawah yang mengganggu area baca. |
| **Berubah dari `0` → `>= 1` item** | Render `.sticky-checkout-drawer`, lalu `requestAnimationFrame` menambahkan kelas `.is-visible` (`aria-hidden="false"`). | Transisi *slide-up*: `transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease, visibility 0.28s`. Blok total memakai `aria-live="polite" aria-atomic="true"`. |
| **Berubah dari `>= 1` → `>= 1` item** | Render ulang isi dengan `.is-visible` langsung aktif (`wasAlreadyVisible === true`). | Angka total, chip item (maks `max-h-20 overflow-y-auto`), dan subtotal kategori diperbarui seketika tanpa mengulang animasi *slide-up*. |
| **Berubah dari `>= 1` → `0` item / klik `#drawer-clear-btn`** | `clearSelection()` → hapus kelas `.is-visible`, set `aria-hidden="true"`, nonaktifkan seluruh tombol di dalam *drawer* (`disabled = true`), lalu tampilkan *toast* `info` (`"Pilihan tagihan telah dibersihkan."`). | Transisi *slide-down* keluar *viewport* (`translateY(100%)`). |
| **Klik `#drawer-proceed-btn`** | `rememberFocusBeforeModal()` lalu `openConfirmationModal()`. | Menyimpan elemen pemicu fokus sebelum membuka modal konfirmasi. Tombol dikunci (`disabled`) bila `canProceedToConfirmation()` bernilai `false`. |

---

## 4. Modal Validasi Identitas Dua Lapis (`confirmModal.js`)
- **Animasi Masuk:** `.animate-modal-in` (`modalEntrance`, `0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards`) dengan *backdrop* `.modal-backdrop`.
- **Isolasi Guliran (*Scroll Lock*):** Saat terbuka, `document.body.style.overflow = 'hidden'` aktif; area isi modal dibatasi `max-h-[75vh] overflow-y-auto overscroll-contain` dan *backdrop* memakai `overflow-hidden overscroll-contain` agar layar belakang tidak ikut bergulir.
- **Fokus Awal:** Pada render pertama modal, fokus diarahkan ke `#modal-close-x-btn` agar posisi awal tampilan tetap di bagian atas (identitas **Nama** & **NIM**).
- **Pembaruan *In-Place* (Stabilitas *Scroll*):** Saat pengguna mencentang/melepas `#modal-verify-identity-checkbox`, `setIdentityVerified()` memperbarui *checkbox* dan status `disabled` pada `#modal-confirm-bank-btn` secara langsung di DOM (`if (existingBackdrop)`) tanpa merender ulang seluruh modal sehingga posisi *scroll* tidak melompat ke atas.
- **Pemicu Tutup Modal:** Klik `#modal-close-x-btn`, klik `#modal-cancel-btn`, klik langsung area gelap `#confirmation-modal-backdrop`, atau tekan tombol `Escape`. Seluruhnya mereset `document.body.style.overflow = ''`, memanggil `closeConfirmationModal()`, dan memanggil `restoreFocusAfterModal()`. Khusus `Escape`, `#sr-live-announcer` juga membacakan `"Dialog konfirmasi pembayaran ditutup."`.
- **Konfirmasi Akhir (`#modal-confirm-bank-btn`):** Memvalidasi ulang `canConfirmBankRedirect(selectedBills, isIdentityVerified)`, melepas *scroll lock*, membuat tiket referensi (`UMM-KHS-<4 digit akhir NIM>-<4 digit acak>`), memanggil `completeCheckout(ticket)`, mengembalikan fokus, memicu *toast* `success` (`3500ms`), mengumumkan `"Validasi identitas berhasil. Tiket pembayaran siap diteruskan ke bank."`, lalu menggulir halus ke atas (`window.scrollTo({ top: 0, behavior: 'smooth' })`).

---

## 5. Tiket Kesiapan Portal Bank (`renderBankTicket` di `confirmModal.js`)
- **Animasi & Pencegahan *Flicker*:** Menggunakan `.animate-ticket-in` (`ticketReveal`, `0.25s ease-out forwards`). Variabel `lastRenderedTicket` mencegah DOM tiket dirender ulang ketika pengguna mencentang *checkbox* lain di halaman saat tiket yang sama masih tampil.
- **Salin Kode (`#copy-ref-code-btn`):** Memanggil `navigator.clipboard.writeText(ticket.referenceCode)`. Jika berhasil, tampil *toast* `success` (`"Kode referensi {kode} berhasil disalin."`); jika Clipboard API ditolak/*fallback*, tampil *toast* `info` berisi kode referensi.
- **Tutup Tiket (`#dismiss-ticket-btn`):** Memanggil `dismissCompletedTicket()` untuk mengosongkan `#bank-ticket-root` dan mereset `lastRenderedTicket`.

---

## 6. Sistem Notifikasi Toast (`toast.js` & `main.js`)
- **Posisi Dinamis Mengikuti *Navbar*:** `updateToastContainerPosition()` menghitung `Math.max(16, Math.round(navBottom + 12))` dari `getBoundingClientRect().bottom` elemen `#navbar-header-root` setiap kali render, `scroll`, dan `resize`. Saat berada di paling atas, *toast* turun di bawah *navbar* merah; saat di-*scroll* ke bawah, *toast* menempel `16px` dari tepi atas *viewport*.
- **Varian & Atribut Aksesibilitas:** Setiap *toast* memiliki `role="status"` dan tombol tutup (`aria-label="Tutup notifikasi"`), dengan varian warna `success` (`bg-emerald-900`), `info` (`bg-slate-900`), dan `warning` (`bg-amber-900`).
- **Durasi & Animasi:**
  - Masuk: `.animate-toast-in` (`toastSlideUp`, `0.22s ease-out forwards`).
  - Auto-dismiss: default `2800ms` (`3500ms` khusus pembuatan tiket validasi bank).
  - Keluar (manual maupun otomatis): `opacity: 0`, `transform: translateY(-6px)`, `transition: all 0.18s ease`, lalu elemen dihapus dari DOM setelah `180ms`.

---

## 7. Aksesibilitas Keyboard & Screen Reader (`a11yManager.js`)
- **`Escape`:** Menutup modal saat `state.isModalOpen === true`, mengembalikan fokus ke `#drawer-proceed-btn`, dan mengirim pengumuman ke `#sr-live-announcer`.
- **`Tab` / `Shift + Tab` (*Focus Trap*):** Saat modal aktif, fokus berputar di antara elemen fokus aktif (`button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`) di dalam `#confirmation-dialog-box`.
- **Pengumuman Dinamis:** `announceToScreenReader()` mengosongkan `textContent` elemen `#sr-live-announcer` lalu mengisinya kembali di dalam `requestAnimationFrame` agar pembaca layar selalu membacakan pesan terbaru.
- **Label ARIA:** Setiap *checkbox* tagihan menyertakan nama biaya dan nominal Rupiah; setiap input nominal terkunci menyertakan label deskriptif; grup filter memakai `role="group"`; modal memakai `role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title"`; tiket akhir memakai `role="region"`.

---

## 8. Ringkasan Spesifikasi Animasi (`css/animations.css` & `css/layout.css`)
| Kelas / Selector | Keyframe / Properti | Durasi & *Easing* |
| :--- | :--- | :--- |
| `.skeleton-shimmer` | `shimmerPulse` (`background-position: -200% → 200%`) | `1.4s ease-in-out infinite` |
| `.animate-modal-in` | `modalEntrance` (`opacity`, `translateY(12px) scale(0.985) → 1`) | `0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards` |
| `.animate-toast-in` | `toastSlideUp` (`opacity`, `translateY(16px) → 0`) | `0.22s ease-out forwards` |
| `.animate-ticket-in` | `ticketReveal` (`opacity`, `translateY(-8px) → 0`) | `0.25s ease-out forwards` |
| `.sticky-checkout-drawer` | `transform`, `opacity`, `visibility` | `0.28s cubic-bezier(0.16, 1, 0.3, 1)` / `0.22s ease` / `0.28s` (`transition: none` saat `prefers-reduced-motion: reduce`) |
| `.bill-row-active` | `background-color`, `border-color` | `0.15s ease` |

---

## 9. Catatan Audit Interaksi (Temuan Kode Saat Ini)
1. **Dukungan `prefers-reduced-motion` belum menyeluruh:** Aturan `@media (prefers-reduced-motion: reduce)` saat ini baru diterapkan pada `.sticky-checkout-drawer` (`css/layout.css`), belum menonaktifkan *keyframe animation* di `css/animations.css`.
2. **Spasi di akhir input pencarian:** Karena `sanitizeSearchQuery()` menjalankan `.trim()` setiap event `input`, pengetikan frasa lebih dari satu kata dapat langsung memangkas spasi sementara sebelum kata berikutnya diketik.
3. **Cakupan tombol *Pilih Semua Aktif*:** `selectAllActive()` selalu memilih seluruh 4 tagihan aktif tanpa memperhatikan `currentFilter` atau `searchQuery`, dan tombol `#quick-select-all-btn` tetap tampil saat filter berada di tab **Sudah Lunas (Rp 0)**.