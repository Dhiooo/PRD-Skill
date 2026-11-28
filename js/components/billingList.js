/**
 * Komponen Daftar Tagihan Adaptif (Desktop Table + Mobile Cards)
 * Mendukung pengelompokan semester, collapsible riwayat lunas, filter, dan pencarian.
 */

import { FILTER_OPTIONS, FEE_CATEGORIES } from '../config/constants.js';
import { formatRupiah, formatDateID, escapeHtml } from '../utils/formatter.js';
import { filterAndGroupBills } from '../core/billingService.js';
import {
  toggleBill,
  selectAllActive,
  clearSelection,
  setFilter,
  setSearchQuery,
  togglePaidHistory
} from '../core/store.js';
import { showToast } from '../utils/toast.js';
import { announceToScreenReader } from '../core/a11yManager.js';

function getCategoryBadgeHtml(catKey) {
  const meta = FEE_CATEGORIES[catKey] || { label: catKey, cssClass: 'category-spp' };
  return `<span class="category-pill ${meta.cssClass}">${escapeHtml(meta.label)}</span>`;
}

function renderDesktopRow(bill, isSelected) {
  const isPaid = bill.sisaKekurangan === 0;
  const rowClass = isPaid
    ? 'bill-row-paid'
    : isSelected
      ? 'bill-row-active bill-row-selected cursor-pointer'
      : 'bill-row-active bg-white cursor-pointer';

  const checkboxHtml = isPaid
    ? `<span class="inline-block text-slate-300 text-xs font-semibold" aria-hidden="true">—</span>`
    : `<input
        type="checkbox"
        class="bill-item-checkbox w-4 h-4 rounded border-slate-300 text-umm-maroon focus:ring-umm-maroon cursor-pointer"
        data-bill-id="${escapeHtml(bill.id)}"
        aria-label="Pilih ${escapeHtml(bill.jenisBiaya)} sebesar ${formatRupiah(bill.sisaKekurangan)}"
        ${isSelected ? 'checked' : ''}
      />`;

  const statusBadge = isPaid
    ? `<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold tracking-wide bg-emerald-600 text-white shadow-xs">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
        </svg>
        LUNAS
      </span>`
    : `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
        BELUM LUNAS
      </span>`;

  return `
    <tr class="${rowClass}" data-row-bill-id="${escapeHtml(bill.id)}" data-is-paid="${isPaid}">
      <td class="py-3.5 pl-5 pr-3 text-center align-middle">${checkboxHtml}</td>
      <td class="py-3.5 px-3 text-xs text-slate-600 whitespace-normal break-words">
        <div class="font-semibold text-slate-700">${escapeHtml(bill.periode)}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">Jatuh tempo: ${formatDateID(bill.jatuhTempo)}</div>
      </td>
      <td class="py-3.5 px-3 whitespace-normal break-words">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          ${getCategoryBadgeHtml(bill.kategori)}
          <span class="text-[11px] font-mono text-slate-400">${escapeHtml(bill.kodeTagihan)}</span>
        </div>
        <div class="text-sm font-bold ${isPaid ? 'text-slate-500' : 'text-slate-900'} leading-snug whitespace-normal break-words">
          ${escapeHtml(bill.jenisBiaya)}
        </div>
      </td>
      <td class="py-3.5 px-3 text-right font-mono tabular-nums text-xs sm:text-sm ${isPaid ? 'text-slate-400' : 'text-slate-600'}">
        ${formatRupiah(bill.totalTagihan)}
      </td>
      <td class="py-3.5 px-3 text-right font-mono tabular-nums text-xs sm:text-sm ${isPaid ? 'text-slate-400' : 'text-slate-600'}">
        ${formatRupiah(bill.terbayar)}
      </td>
      <td class="py-3.5 px-3 text-right">
        <div class="relative inline-flex items-center justify-end">
          <span class="absolute left-2.5 text-slate-400 pointer-events-none" title="Nominal terkunci otomatis">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </span>
          <input
            type="text"
            value="${formatRupiah(bill.sisaKekurangan)}"
            disabled
            readonly
            tabindex="-1"
            aria-label="Nominal sisa kekurangan ${escapeHtml(bill.jenisBiaya)} terkunci"
            class="locked-nominal-field w-40 sm:w-44 pl-7 pr-3 py-1.5 text-right text-xs sm:text-sm font-bold rounded-lg"
          />
        </div>
      </td>
      <td class="py-3.5 pl-3 pr-5 text-center align-middle">${statusBadge}</td>
    </tr>
  `;
}

function renderMobileCard(bill, isSelected) {
  const isPaid = bill.sisaKekurangan === 0;
  const cardBorder = isPaid
    ? 'bg-slate-50 border-slate-200 opacity-75'
    : isSelected
      ? 'bg-umm-maroon-soft border-umm-maroon ring-1 ring-umm-maroon cursor-pointer'
      : 'bg-white border-slate-200 hover:border-slate-300 cursor-pointer';

  return `
    <article
      class="rounded-xl border p-4 transition ${cardBorder}"
      data-row-bill-id="${escapeHtml(bill.id)}"
      data-is-paid="${isPaid}"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-3 min-w-0">
          ${
            isPaid
              ? `<span class="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold shrink-0">✓</span>`
              : `<input
                  type="checkbox"
                  class="bill-item-checkbox mt-1 w-5 h-5 rounded border-slate-300 text-umm-maroon focus:ring-umm-maroon cursor-pointer shrink-0"
                  data-bill-id="${escapeHtml(bill.id)}"
                  aria-label="Pilih ${escapeHtml(bill.jenisBiaya)} sebesar ${formatRupiah(bill.sisaKekurangan)}"
                  ${isSelected ? 'checked' : ''}
                />`
          }
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              ${getCategoryBadgeHtml(bill.kategori)}
              <span class="text-[11px] font-medium text-slate-500">${escapeHtml(bill.periode)}</span>
            </div>
            <h3 class="text-sm font-bold ${isPaid ? 'text-slate-500' : 'text-slate-900'} leading-snug whitespace-normal break-words">
              ${escapeHtml(bill.jenisBiaya)}
            </h3>
          </div>
        </div>

        <div class="shrink-0">
          ${
            isPaid
              ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-600 text-white">LUNAS</span>`
              : `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">AKTIF</span>`
          }
        </div>
      </div>

      <div class="mt-3 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-3">
        <div class="text-[11px] text-slate-500">
          <span>Jatuh tempo:</span>
          <strong class="text-slate-700 block">${formatDateID(bill.jatuhTempo)}</strong>
        </div>

        <div class="relative inline-flex items-center">
          <span class="absolute left-2.5 text-slate-400 pointer-events-none">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </span>
          <input
            type="text"
            value="${formatRupiah(bill.sisaKekurangan)}"
            disabled
            readonly
            tabindex="-1"
            aria-label="Nominal sisa kekurangan ${escapeHtml(bill.jenisBiaya)} terkunci"
            class="locked-nominal-field w-36 pl-7 pr-2.5 py-1.5 text-right text-xs font-bold rounded-lg"
          />
        </div>
      </div>
    </article>
  `;
}

function renderTableHeader(allActiveSelected, someActiveSelected, hasActiveBills) {
  return `
    <thead>
      <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600">
        <th scope="col" class="py-3.5 pl-5 pr-3 w-12 text-center">
          <input
            type="checkbox"
            id="master-select-all-checkbox"
            aria-label="Pilih semua tagihan aktif"
            ${!hasActiveBills ? 'disabled' : ''}
            ${allActiveSelected ? 'checked' : ''}
            class="w-4 h-4 rounded border-slate-300 text-umm-maroon focus:ring-umm-maroon cursor-pointer"
          />
        </th>
        <th scope="col" class="py-3.5 px-3">Periode &amp; Tempo</th>
        <th scope="col" class="py-3.5 px-3 min-w-[250px]">Jenis Biaya / Nama Tagihan</th>
        <th scope="col" class="py-3.5 px-3 text-right">Total Tagihan</th>
        <th scope="col" class="py-3.5 px-3 text-right">Sudah Dibayar</th>
        <th scope="col" class="py-3.5 px-3 text-right min-w-[190px]">Sisa Kekurangan (Terkunci)</th>
        <th scope="col" class="py-3.5 pl-3 pr-5 text-center">Status</th>
      </tr>
    </thead>
  `;
}

export function renderBillingList(state) {
  const root = document.getElementById('billing-list-root');
  if (!root) return;

  const { bills, selectedBillIds, currentFilter, searchQuery, isPaidHistoryExpanded } = state;
  const { activeBills, paidBills, totalFilteredCount } = filterAndGroupBills(
    bills,
    currentFilter,
    searchQuery
  );

  const allUnpaidBills = bills.filter((b) => b.sisaKekurangan > 0);
  const selectedActiveCount = allUnpaidBills.filter((b) => selectedBillIds.has(b.id)).length;
  const allActiveSelected = allUnpaidBills.length > 0 && selectedActiveCount === allUnpaidBills.length;
  const someActiveSelected = selectedActiveCount > 0 && selectedActiveCount < allUnpaidBills.length;

  const filterButtonsHtml = FILTER_OPTIONS.map((opt) => {
    const isActive = opt.key === currentFilter;
    const btnClass = isActive
      ? 'bg-umm-maroon text-white shadow-xs'
      : 'bg-slate-100 text-slate-700 hover:bg-slate-200';
    return `
      <button
        type="button"
        data-filter-key="${opt.key}"
        class="filter-pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition focus-ring-umm ${btnClass}"
      >
        ${opt.label}
      </button>
    `;
  }).join('');

  root.innerHTML = `
    <section class="surface-card overflow-hidden">
      <!-- Toolbar Pencarian, Filter Status & Quick Select -->
      <div class="p-5 border-b border-slate-200 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 class="text-base sm:text-lg font-bold text-slate-900">Daftar Rincian Tagihan Semester</h2>
            <p class="text-xs text-slate-500 mt-0.5">
              Dikelompokkan berdasarkan status kewajiban agar Anda fokus pada tagihan aktif.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            ${
              allUnpaidBills.length > 0
                ? `<button
                    type="button"
                    id="quick-select-all-btn"
                    class="px-3 py-1.5 rounded-lg text-xs font-bold border border-umm-maroon text-umm-maroon hover:bg-umm-light transition focus-ring-umm"
                  >
                    ${allActiveSelected ? 'Batalkan Semua Pilihan' : `Pilih Semua Aktif (${allUnpaidBills.length})`}
                  </button>`
                : ''
            }
          </div>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter status tagihan">
            ${filterButtonsHtml}
          </div>

          <div class="relative w-full sm:w-64">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="search"
              id="bill-search-input"
              value="${escapeHtml(searchQuery)}"
              placeholder="Cari SPP, UTS, DPP, HER..."
              aria-label="Cari nama tagihan atau periode"
              class="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-lg border border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-umm-maroon focus:outline-none"
            />
          </div>
        </div>
      </div>

      ${
        totalFilteredCount === 0
          ? `<div class="py-12 px-4 text-center space-y-2">
              <p class="text-sm font-semibold text-slate-700">Tidak ada tagihan yang cocok dengan filter atau pencarian Anda.</p>
              <button type="button" id="reset-filter-search-btn" class="text-xs font-bold text-umm-maroon underline">
                Reset Filter &amp; Pencarian
              </button>
            </div>`
          : `
            <!-- GROUP 1: TAGIHAN AKTIF (SISA > RP 0) -->
            ${
              activeBills.length > 0
                ? `<div class="border-b border-slate-200">
                    <div class="bg-amber-50/60 px-5 py-2.5 border-b border-amber-200/70 flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                        <h3 class="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                          Tagihan Aktif — Belum Lunas (${activeBills.length} Item)
                        </h3>
                      </div>
                      <span class="text-[11px] font-medium text-amber-800 hidden sm:inline">
                        Klik baris atau kotak centang untuk memilih
                      </span>
                    </div>

                    <!-- Desktop Table -->
                    <div class="desktop-table-wrapper">
                      <table class="w-full text-left border-collapse">
                        ${renderTableHeader(allActiveSelected, someActiveSelected, allUnpaidBills.length > 0)}
                        <tbody class="divide-y divide-slate-200 text-sm">
                          ${activeBills.map((bill) => renderDesktopRow(bill, selectedBillIds.has(bill.id))).join('')}
                        </tbody>
                      </table>
                    </div>

                    <!-- Mobile Cards -->
                    <div class="mobile-cards-wrapper p-4">
                      ${activeBills.map((bill) => renderMobileCard(bill, selectedBillIds.has(bill.id))).join('')}
                    </div>
                  </div>`
                : ''
            }

            <!-- GROUP 2: RIWAYAT TAGIHAN LUNAS (RP 0) — COLLAPSIBLE -->
            ${
              paidBills.length > 0
                ? `<div>
                    <button
                      type="button"
                      id="toggle-paid-history-btn"
                      aria-expanded="${isPaidHistoryExpanded}"
                      class="w-full bg-emerald-50/50 hover:bg-emerald-50 px-5 py-3 flex items-center justify-between text-left transition focus-ring-umm"
                    >
                      <div class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-emerald-600"></span>
                        <h3 class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                          Riwayat Tagihan Lunas — Sisa Rp 0 (${paidBills.length} Item)
                        </h3>
                      </div>
                      <span class="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                        <span>${isPaidHistoryExpanded ? 'Sembunyikan' : 'Tampilkan'}</span>
                        <svg class="w-4 h-4 transition-transform ${isPaidHistoryExpanded ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>

                    ${
                      isPaidHistoryExpanded
                        ? `
                          <div class="desktop-table-wrapper border-t border-slate-200">
                            <table class="w-full text-left border-collapse">
                              <tbody class="divide-y divide-slate-200 text-sm">
                                ${paidBills.map((bill) => renderDesktopRow(bill, false)).join('')}
                              </tbody>
                            </table>
                          </div>
                          <div class="mobile-cards-wrapper p-4 border-t border-slate-200">
                            ${paidBills.map((bill) => renderMobileCard(bill, false)).join('')}
                          </div>
                        `
                        : ''
                    }
                  </div>`
                : ''
            }
          `
      }
    </section>
  `;

  // Set indeterminate state on master checkbox
  const masterCheckbox = document.getElementById('master-select-all-checkbox');
  if (masterCheckbox) {
    masterCheckbox.indeterminate = someActiveSelected;
    masterCheckbox.addEventListener('change', (e) => {
      if (e.target.checked) {
        const count = selectAllActive();
        showToast(`${count} tagihan aktif dipilih untuk dibayarkan.`, 'info');
      } else {
        clearSelection();
        showToast('Seluruh pilihan tagihan dibatalkan.', 'info');
      }
    });
  }

  // Quick Select All Button
  document.getElementById('quick-select-all-btn')?.addEventListener('click', () => {
    if (allActiveSelected) {
      clearSelection();
      showToast('Seluruh pilihan tagihan dibatalkan.', 'info');
    } else {
      const count = selectAllActive();
      showToast(`${count} tagihan aktif dipilih untuk dibayarkan.`, 'info');
    }
  });

  // Filter buttons
  document.querySelectorAll('.filter-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filterKey);
    });
  });

  // Search input (preserve cursor position after re-render)
  const searchInput = document.getElementById('bill-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const cursorPos = e.target.selectionStart;
      setSearchQuery(e.target.value);
      const nextInput = document.getElementById('bill-search-input');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(cursorPos, cursorPos);
      }
    });
  }

  // Reset filter/search
  document.getElementById('reset-filter-search-btn')?.addEventListener('click', () => {
    setFilter('all');
    setSearchQuery('');
  });

  // Collapsible Paid History
  document.getElementById('toggle-paid-history-btn')?.addEventListener('click', togglePaidHistory);

  // Row & Checkbox Selection Listeners
  document.querySelectorAll('[data-row-bill-id]').forEach((rowEl) => {
    const isPaid = rowEl.dataset.isPaid === 'true';
    if (isPaid) return;

    const billId = rowEl.dataset.rowBillId;
    rowEl.addEventListener('click', (event) => {
      if (event.target.classList.contains('bill-item-checkbox')) return;
      const selected = toggleBill(billId);
      const targetBill = bills.find((b) => b.id === billId);
      if (targetBill) {
        announceToScreenReader(
          `${targetBill.jenisBiaya} ${selected ? 'dipilih' : 'batal dipilih'}.`
        );
      }
    });
  });

  document.querySelectorAll('.bill-item-checkbox').forEach((cb) => {
    cb.addEventListener('change', (event) => {
      const billId = cb.dataset.billId;
      const selected = toggleBill(billId, event.target.checked);
      const targetBill = bills.find((b) => b.id === billId);
      if (targetBill) {
        announceToScreenReader(
          `${targetBill.jenisBiaya} ${selected ? 'dipilih' : 'batal dipilih'}.`
        );
      }
    });
  });
}
