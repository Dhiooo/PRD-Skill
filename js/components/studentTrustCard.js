/**
 * Komponen Kartu Identitas Mahasiswa Terverifikasi & Jaminan Keamanan Nominal (FR-03, FR-05)
 */

import { formatRupiah, escapeHtml } from '../utils/formatter.js';
import { calculateSummaryMetrics } from '../core/billingService.js';
import { toggleSecurityNote } from '../core/store.js';

export function renderStudentTrustCard(state) {
  const root = document.getElementById('student-trust-card-root');
  if (!root || !state.student) return;

  const { student, bills, selectedBillIds, isSecurityNoteExpanded } = state;
  const metrics = calculateSummaryMetrics(bills, selectedBillIds);

  root.innerHTML = `
    <section class="surface-card p-5 sm:p-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <!-- Identitas Mahasiswa -->
        <div class="space-y-2">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-umm-maroon bg-umm-light border border-red-200 px-2.5 py-0.5 rounded-md">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Identitas Pembayar Terverifikasi</span>
          </div>

          <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pembayaran Tagihan Akademik Mahasiswa
          </h1>

          <div class="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm text-slate-600 pt-0.5">
            <div>
              Nama: <span class="font-bold text-slate-900">${escapeHtml(student.nama)}</span>
            </div>
            <div>
              NIM: <span class="font-bold font-mono tabular-nums text-slate-900">${escapeHtml(student.nim)}</span>
            </div>
            <div>
              Program Studi: <span class="font-semibold text-slate-800">${escapeHtml(student.jurusan)} (${escapeHtml(student.fakultas)})</span>
            </div>
          </div>
        </div>

        <!-- Ringkasan Finansial 3 Kartu -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
          <div class="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Sisa Kewajiban</p>
            <p class="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
              ${formatRupiah(metrics.totalUnpaidAll)}
            </p>
          </div>

          <div class="bg-amber-50/70 border border-amber-200 rounded-xl px-4 py-3">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-amber-800">Tagihan Aktif</p>
            <p class="text-base sm:text-lg font-extrabold text-amber-900 tabular-nums mt-0.5">
              ${metrics.activeCountAll} Item
            </p>
          </div>

          <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl px-4 py-3">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Riwayat Lunas</p>
            <p class="text-base sm:text-lg font-extrabold text-emerald-800 tabular-nums mt-0.5">
              ${metrics.paidCountAll} Item
            </p>
          </div>
        </div>
      </div>

      <!-- Security & Locked Nominal Assurance Bar -->
      <div class="mt-4 pt-4 border-t border-slate-100">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <div class="flex items-start gap-2">
            <svg class="w-4 h-4 text-umm-maroon shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <p>
              <strong class="text-slate-800">Proteksi Nominal Terkunci (Read-Only):</strong> Angka pembayaran ditarik langsung dari server Biro Keuangan UMM dan tidak dapat diubah manual.
            </p>
          </div>

          <button
            type="button"
            id="toggle-security-note-btn"
            class="text-umm-maroon hover:text-umm-dark font-semibold underline shrink-0 self-start sm:self-auto focus-ring-umm rounded"
          >
            ${isSecurityNoteExpanded ? 'Sembunyikan Detail Keamanan' : 'Cara Kerja Proteksi'}
          </button>
        </div>

        ${
          isSecurityNoteExpanded
            ? `<div class="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-1">
                <p><strong>1. Anti Salah Ketik:</strong> Anda cukup mencentang tagihan yang ingin dilunasi tanpa mengetik nominal Rupiah.</p>
                <p><strong>2. Tagihan Lunas Terproteksi:</strong> Item dengan sisa Rp 0 otomatis terkunci dan tidak dapat dicentang ulang.</p>
                <p><strong>3. Validasi Identitas Dua Lapis:</strong> Sistem menampilkan Nama &amp; NIM Anda secara eksplisit sebelum membuat tiket pembayaran bank.</p>
              </div>`
            : ''
        }
      </div>
    </section>
  `;

  document.getElementById('toggle-security-note-btn')?.addEventListener('click', toggleSecurityNote);
}
