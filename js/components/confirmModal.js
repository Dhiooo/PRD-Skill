/**
 * Komponen Modal Verifikasi Identitas Dua Lapis & Tiket Kesiapan Portal Bank
 * Mengimplementasikan FR-05, UI-04, UI-05, AC-04, AC-07, serta batas Out of Scope (5.2).
 */

import { BANK_PARTNER_INFO } from '../config/constants.js';
import { formatRupiah, escapeHtml } from '../utils/formatter.js';
import { calculateSummaryMetrics, createBankReadinessTicket } from '../core/billingService.js';
import { canConfirmBankRedirect } from '../utils/validator.js';
import {
  getState,
  closeConfirmationModal,
  setIdentityVerified,
  completeCheckout,
  dismissCompletedTicket
} from '../core/store.js';
import { showToast } from '../utils/toast.js';
import { restoreFocusAfterModal, announceToScreenReader } from '../core/a11yManager.js';

let lastRenderedTicket = null;

export function renderBankTicket(state) {
  const root = document.getElementById('bank-ticket-root');
  if (!root) return;

  const ticket = state.completedTicket;
  if (!ticket) {
    lastRenderedTicket = null;
    root.innerHTML = '';
    return;
  }

  // Jangan render ulang DOM tiket hijau jika tiket yang sama sudah tampil,
  // agar animasi animate-ticket-in tidak terpicu ulang saat checkbox dicentang/dihapus.
  if (lastRenderedTicket === ticket && root.innerHTML !== '') {
    return;
  }
  lastRenderedTicket = ticket;

  root.innerHTML = `
    <section class="animate-ticket-in bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-5 sm:p-6 shadow-md" role="region" aria-label="Tiket validasi pembayaran siap bank">
      <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-4 border-b border-emerald-200">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <span class="inline-block text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-200/70 px-2.5 py-0.5 rounded-md">
              Validasi Terkunci — Siap Bank
            </span>
            <h2 class="text-lg sm:text-xl font-extrabold text-emerald-950 mt-1">
              Tiket Pembayaran Siap Diteruskan ke Bank Mitra UMM
            </h2>
            <p class="text-xs text-emerald-800 mt-0.5">
              Waktu Validasi: <strong>${escapeHtml(ticket.validatedAt)}</strong>
            </p>
          </div>
        </div>

        <button
          type="button"
          id="dismiss-ticket-btn"
          class="self-start text-xs font-bold text-emerald-800 hover:text-emerald-950 underline focus-ring-umm rounded"
        >
          Tutup Tiket
        </button>
      </div>

      <!-- Kode Referensi & Identitas Tujuan -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-b border-emerald-200">
        <div class="bg-white rounded-xl border border-emerald-200 p-4">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Kode Referensi Validasi KHS</p>
          <div class="flex items-center justify-between gap-2 mt-1">
            <span id="ticket-ref-code" class="font-mono text-base sm:text-lg font-extrabold text-slate-900">
              ${escapeHtml(ticket.referenceCode)}
            </span>
            <button
              type="button"
              id="copy-ref-code-btn"
              class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shrink-0 focus-ring-umm"
            >
              Salin Kode
            </button>
          </div>
          <p class="text-[11px] text-slate-500 mt-1.5">
            Kanal: ${escapeHtml(BANK_PARTNER_INFO.channelName)}
          </p>
        </div>

        <div class="bg-white rounded-xl border border-emerald-200 p-4 space-y-1">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Identitas Mahasiswa Tujuan</p>
          <p class="text-sm font-extrabold text-slate-900">${escapeHtml(ticket.student.nama)}</p>
          <p class="text-sm font-bold font-mono tabular-nums text-slate-800">NIM: ${escapeHtml(ticket.student.nim)}</p>
          <p class="text-xs text-slate-600">${escapeHtml(ticket.student.jurusan)} — ${escapeHtml(ticket.student.fakultas)}</p>
        </div>
      </div>

      <!-- Rincian Tagihan Tervalidasi -->
      <div class="py-4 space-y-2.5">
        <p class="text-xs font-bold uppercase tracking-wider text-emerald-900">
          Rincian ${ticket.items.length} Tagihan Tervalidasi:
        </p>
        <ul class="bg-white rounded-xl border border-emerald-200 divide-y divide-slate-100">
          ${ticket.items
            .map(
              (item) => `
              <li class="px-4 py-2.5 flex items-start justify-between gap-4 text-xs sm:text-sm">
                <span class="font-semibold text-slate-800 whitespace-normal break-words">${escapeHtml(item.jenisBiaya)}</span>
                <span class="font-mono tabular-nums font-bold text-slate-900 shrink-0">${formatRupiah(item.nominal)}</span>
              </li>
            `
            )
            .join('')}
        </ul>

        <div class="flex items-center justify-between bg-emerald-900 text-white rounded-xl px-4 py-3 mt-2">
          <span class="text-xs font-bold uppercase tracking-wider">Total Nominal Transfer</span>
          <span class="text-lg sm:text-xl font-extrabold font-mono tabular-nums text-amber-300">
            ${formatRupiah(ticket.grandTotal)}
          </span>
        </div>
      </div>

      <p class="text-xs text-emerald-900 bg-emerald-100/80 border border-emerald-300 rounded-lg px-3.5 py-2.5 leading-relaxed">
        <strong>Catatan Ruang Lingkup Sistem:</strong> ${escapeHtml(BANK_PARTNER_INFO.outOfScopeNotice)}
      </p>
    </section>
  `;

  document.getElementById('dismiss-ticket-btn')?.addEventListener('click', dismissCompletedTicket);

  document.getElementById('copy-ref-code-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ticket.referenceCode);
      showToast(`Kode referensi ${ticket.referenceCode} berhasil disalin.`, 'success');
    } catch {
      showToast(`Kode referensi: ${ticket.referenceCode}`, 'info');
    }
  });
}

export function renderConfirmModal(state) {
  const root = document.getElementById('confirm-modal-root');
  if (!root) return;

  // Bebaskan kembali scroll halaman utama saat modal tertutup
  if (!state.isModalOpen || !state.student) {
    document.body.style.overflow = '';
    root.innerHTML = '';
    return;
  }

  // Kunci scroll halaman belakang selama modal aktif
  document.body.style.overflow = 'hidden';

  const { student, bills, selectedBillIds, isIdentityVerified } = state;
  const metrics = calculateSummaryMetrics(bills, selectedBillIds);
  const canSubmitBank = canConfirmBankRedirect(metrics.selectedBills, isIdentityVerified);

  // Perbarui status tombol & checkbox secara in-place agar scroll modal tidak melompat
  const existingBackdrop = document.getElementById('confirmation-modal-backdrop');
  if (existingBackdrop) {
    const verifyCheckbox = document.getElementById('modal-verify-identity-checkbox');
    const confirmBtn = document.getElementById('modal-confirm-bank-btn');
    if (verifyCheckbox) verifyCheckbox.checked = Boolean(isIdentityVerified);
    if (confirmBtn) confirmBtn.disabled = !canSubmitBank;
    return;
  }

  root.innerHTML = `
    <div
      id="confirmation-modal-backdrop"
      class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div
        id="confirmation-dialog-box"
        class="animate-modal-in bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto"
      >
        <!-- Header Modal -->
        <div class="bg-umm-maroon text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-red-200 block">
              Validasi Akhir Pembayaran
            </span>
            <h2 id="confirm-modal-title" class="text-lg font-extrabold">
              Konfirmasi Identitas &amp; Rincian Tagihan
            </h2>
          </div>
          <button
            type="button"
            id="modal-close-x-btn"
            aria-label="Tutup dialog konfirmasi"
            class="text-white/80 hover:text-white p-1.5 rounded-lg focus-ring-umm"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Body Modal -->
        <div class="p-6 space-y-5 max-h-[75vh] overflow-y-auto overscroll-contain">
          <!-- UI-04 & FR-05: Kartu Identitas Netral Terverifikasi (Non-Warning) -->
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div class="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
              <svg class="w-4 h-4 text-umm-maroon shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Identitas Tujuan Pembayaran Terverifikasi</span>
            </div>

            <div class="space-y-1 text-slate-900">
              <p class="text-base sm:text-lg font-bold leading-snug">
                Nama Mahasiswa: <span class="font-extrabold text-slate-950">${escapeHtml(student.nama)}</span>
              </p>
              <p class="text-base sm:text-lg font-bold font-mono tabular-nums leading-snug">
                NIM: <span class="font-extrabold text-slate-950">${escapeHtml(student.nim)}</span>
              </p>
              <p class="text-xs sm:text-sm text-slate-600 pt-0.5">
                Program Studi: <strong class="font-semibold text-slate-800">${escapeHtml(student.jurusan)} — ${escapeHtml(student.fakultas)}</strong>
              </p>
            </div>
          </div>

          <!-- AC-04 & UI-05: Rincian Tagihan Utuh Tanpa Pemotongan -->
          <div>
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Rincian Tagihan yang Akan Dilunasi (${metrics.selectedCount} Item)
            </h3>
            <ul class="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50/70">
              ${metrics.selectedBills
                .map(
                  (bill, idx) => `
                  <li class="px-4 py-3 flex items-start justify-between gap-4">
                    <div class="min-w-0 flex-1">
                      <span class="text-[11px] font-semibold text-slate-500 block">
                        ${idx + 1}. ${escapeHtml(bill.periode)} • <span class="font-mono">${escapeHtml(bill.kodeTagihan)}</span>
                      </span>
                      <span class="text-sm font-bold text-slate-900 whitespace-normal break-words leading-snug block mt-0.5">
                        ${escapeHtml(bill.jenisBiaya)}
                      </span>
                    </div>
                    <span class="font-mono tabular-nums text-sm font-extrabold text-slate-900 shrink-0 pt-1">
                      ${formatRupiah(bill.sisaKekurangan)}
                    </span>
                  </li>
                `
                )
                .join('')}
            </ul>
          </div>

          <!-- Grand Total Box -->
          <div class="bg-slate-900 text-white rounded-xl px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <p class="text-xs text-slate-300 uppercase tracking-wider font-bold">Total Nominal Transfer</p>
              <p class="text-[11px] text-slate-400 mt-0.5">Nominal ditarik otomatis sesuai database UMM</p>
            </div>
            <p class="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-amber-400 tracking-tight">
              ${formatRupiah(metrics.selectedTotal)}
            </p>
          </div>

          <!-- Kotak Pernyataan Validasi Identitas (AC-07) -->
          <label class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-300 cursor-pointer select-none hover:bg-slate-100 transition">
            <input
              type="checkbox"
              id="modal-verify-identity-checkbox"
              ${isIdentityVerified ? 'checked' : ''}
              class="mt-0.5 w-4 h-4 rounded border-slate-300 text-umm-maroon focus:ring-umm-maroon cursor-pointer"
            />
            <span class="text-xs text-slate-700 leading-relaxed">
              Saya memastikan <strong>Nama (${escapeHtml(student.nama)})</strong>, <strong>NIM (${escapeHtml(student.nim)})</strong>, serta rincian jenis biaya dan nominal di atas sudah benar sebelum diteruskan ke portal bank.
            </span>
          </label>
        </div>

        <!-- Footer Modal -->
        <div class="bg-slate-50 border-t border-slate-200 px-6 py-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            id="modal-cancel-btn"
            class="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 font-semibold text-sm transition focus-ring-umm"
          >
            Ubah Pilihan Tagihan
          </button>
          <button
            type="button"
            id="modal-confirm-bank-btn"
            ${!canSubmitBank ? 'disabled' : ''}
            class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2 focus-ring-umm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Lanjut ke Portal Bank</span>
          </button>
        </div>
      </div>
    </div>
  `;

  const handleClose = () => {
    document.body.style.overflow = '';
    closeConfirmationModal();
    restoreFocusAfterModal();
  };

  document.getElementById('modal-close-x-btn')?.addEventListener('click', handleClose);
  document.getElementById('modal-cancel-btn')?.addEventListener('click', handleClose);

  document.getElementById('confirmation-modal-backdrop')?.addEventListener('click', (event) => {
    if (event.target.id === 'confirmation-modal-backdrop') {
      handleClose();
    }
  });

  document.getElementById('modal-verify-identity-checkbox')?.addEventListener('change', (event) => {
    setIdentityVerified(event.target.checked);
  });

  document.getElementById('modal-confirm-bank-btn')?.addEventListener('click', () => {
    const currentState = getState();
    const currentMetrics = calculateSummaryMetrics(
      currentState.bills,
      currentState.selectedBillIds
    );
    if (!canConfirmBankRedirect(currentMetrics.selectedBills, currentState.isIdentityVerified)) {
      return;
    }

    document.body.style.overflow = '';
    const ticket = createBankReadinessTicket(currentState.student, currentMetrics.selectedBills);
    completeCheckout(ticket);
    restoreFocusAfterModal();
    showToast('Validasi berhasil! Tiket kesiapan pembayaran bank telah dibuat.', 'success', 3500);
    announceToScreenReader('Validasi identitas berhasil. Tiket pembayaran siap diteruskan ke bank.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Fokus ke tombol tutup saat modal pertama kali muncul agar tampilan tetap mulai dari atas (Nama & NIM)
  document.getElementById('modal-close-x-btn')?.focus();
}