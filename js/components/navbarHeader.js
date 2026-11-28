/**
 * Komponen Top Portal Navbar Info KHS UMM
 */

import { escapeHtml } from '../utils/formatter.js';

export function renderNavbarHeader(state) {
  const root = document.getElementById('navbar-header-root');
  if (!root) return;

  const student = state.student;
  const initials = student
    ? student.nama
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
    : 'UMM';

  root.innerHTML = `
    <div class="bg-umm-maroon text-white shadow-md">
      <div class="app-container h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center font-extrabold text-base tracking-tight shadow-inner">
            UMM
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-bold text-base sm:text-lg tracking-tight">INFO KHS</span>
              <span class="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-md">
                Portal Akademik
              </span>
            </div>
            <p class="text-xs text-red-100 hidden sm:block">
              Universitas Muhammadiyah Malang — Sistem Informasi Keuangan Mahasiswa
            </p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="hidden md:flex items-center gap-2 text-xs bg-black/20 border border-white/15 px-3 py-1.5 rounded-full">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="text-red-50 font-medium">Biro Keuangan Terhubung</span>
          </div>

          <div class="flex items-center gap-2.5 pl-2">
            <div class="hidden sm:block text-right">
              <p class="text-sm font-semibold leading-tight">
                ${student ? escapeHtml(student.nama) : 'Memuat profil...'}
              </p>
              <p class="text-xs text-red-200 font-mono tabular-nums">
                ${student ? escapeHtml(student.nim) : '...'}
              </p>
            </div>
            <div class="w-9 h-9 rounded-full bg-white text-umm-maroon font-extrabold flex items-center justify-center text-xs shadow-sm">
              ${escapeHtml(initials)}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
