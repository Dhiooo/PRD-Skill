/**
 * Komponen Floating Checkout Summary Drawer (AC-01, AC-05, AC-06, AC-07, UI-03, UI-05)
 * Muncul otomatis saat >= 1 tagihan dipilih dan tetap mengunci di bawah saat di-scroll.
 */

import { formatRupiah, escapeHtml } from '../utils/formatter.js';
import { calculateSummaryMetrics } from '../core/billingService.js';
import { canProceedToConfirmation } from '../utils/validator.js';
import { clearSelection, openConfirmationModal } from '../core/store.js';
import { showToast } from '../utils/toast.js';
import { rememberFocusBeforeModal } from '../core/a11yManager.js';

export function renderSummaryDrawer(state) {
  const root = document.getElementById('summary-drawer-root');
  if (!root || state.isLoading) return;

  const metrics = calculateSummaryMetrics(state.bills, state.selectedBillIds);
  const existingDrawer = root.querySelector('.sticky-checkout-drawer');

  // Sembunyikan footbar sepenuhnya jika belum ada tagihan yang dipilih (0 item)
  if (metrics.selectedCount === 0 || state.completedTicket) {
    if (existingDrawer) {
      existingDrawer.classList.remove('is-visible');
      existingDrawer.setAttribute('aria-hidden', 'true');
      existingDrawer.querySelectorAll('button').forEach((btn) => {
        btn.disabled = true;
      });
    } else {
      root.innerHTML = '';
    }
    return;
  }

  const canProceed = canProceedToConfirmation(metrics.selectedBills);
  const wasAlreadyVisible = Boolean(
    existingDrawer && existingDrawer.classList.contains('is-visible')
  );

  const categorySummaryHtml =
    metrics.categoryBreakdown.length > 0
      ? `<div class="flex flex-wrap items-center gap-2 mt-1.5">
          ${metrics.categoryBreakdown
            .map(
              (cat) => `
              <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md border border-slate-200">
                <span>${escapeHtml(cat.label)}:</span>
                <strong class="font-mono tabular-nums text-slate-900">${formatRupiah(cat.subtotal)}</strong>
              </span>
            `
            )
            .join('')}
        </div>`
      : '';

  // UI-05 & AC-05: Nama jenis biaya ditampilkan utuh tanpa pemotongan
  const selectedItemsHtml = `
    <div class="mt-1.5 flex flex-wrap gap-1.5 max-h-20 overflow-y-auto pr-1">
      ${metrics.selectedBills
        .map(
          (bill) => `
          <span class="inline-flex items-center gap-1.5 bg-umm-light border border-red-200 text-slate-900 font-semibold text-xs px-2.5 py-1 rounded-lg whitespace-normal break-words">
            <span>${escapeHtml(bill.jenisBiaya)}</span>
            <span class="font-mono tabular-nums text-umm-maroon font-bold">(${formatRupiah(bill.sisaKekurangan)})</span>
          </span>
        `
        )
        .join('')}
    </div>
  `;

  root.innerHTML = `
    <div class="sticky-checkout-drawer ${wasAlreadyVisible ? 'is-visible' : ''}" aria-hidden="false">
      <div class="app-container py-3.5 sm:py-4">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
          <!-- Kiri: Item Terpilih & Rincian Kategori -->
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Item Dipilih:
              </span>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-umm-maroon text-white tabular-nums">
                ${metrics.selectedCount} Tagihan
              </span>
              <button
                type="button"
                id="drawer-clear-btn"
                class="text-xs font-semibold text-slate-500 hover:text-umm-maroon underline ml-1 focus-ring-umm rounded"
              >
                Batalkan Pilihan
              </button>
            </div>

            ${selectedItemsHtml}
            ${categorySummaryHtml}
          </div>

          <!-- Kanan: Total Real-Time & Tombol Lanjut Konfirmasi -->
          <div class="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-2.5 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
            <div class="text-left lg:text-right" aria-live="polite" aria-atomic="true">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Total Pembayaran
              </p>
              <p class="text-xl sm:text-2xl font-extrabold text-umm-maroon font-mono tabular-nums tracking-tight">
                ${formatRupiah(metrics.selectedTotal)}
              </p>
            </div>

            <button
              type="button"
              id="drawer-proceed-btn"
              ${!canProceed ? 'disabled' : ''}
              class="px-5 py-3 rounded-xl font-bold text-sm text-white bg-umm-maroon hover:bg-umm-dark disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed shadow-sm transition flex items-center gap-2 focus-ring-umm"
            >
              <span>Lanjut Konfirmasi</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Picu animasi slide-up jika baru muncul dari kondisi 0 pilihan
  if (!wasAlreadyVisible) {
    requestAnimationFrame(() => {
      root.querySelector('.sticky-checkout-drawer')?.classList.add('is-visible');
    });
  }

  document.getElementById('drawer-clear-btn')?.addEventListener('click', () => {
    clearSelection();
    showToast('Pilihan tagihan telah dibersihkan.', 'info');
  });

  document.getElementById('drawer-proceed-btn')?.addEventListener('click', () => {
    rememberFocusBeforeModal();
    openConfirmationModal();
  });
}