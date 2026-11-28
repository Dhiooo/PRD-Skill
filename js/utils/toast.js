/**
 * Sistem Notifikasi Umpan Balik Instan (Toast Notification — Pilar 5 UX Skill)
 */

import { escapeHtml } from './formatter.js';

const VARIANT_STYLES = {
  success: {
    wrapper: 'bg-emerald-900 text-white border-emerald-700',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />`
  },
  info: {
    wrapper: 'bg-slate-900 text-white border-slate-700',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />`
  },
  warning: {
    wrapper: 'bg-amber-900 text-white border-amber-700',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />`
  }
};

export function showToast(message, variant = 'info', durationMs = 2800) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.info;
  const toastEl = document.createElement('div');
  toastEl.className = `animate-toast-in pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium ${style.wrapper}`;
  toastEl.setAttribute('role', 'status');

  toastEl.innerHTML = `
    <svg class="w-5 h-5 shrink-0 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${style.icon}
    </svg>
    <span class="flex-1 leading-snug">${escapeHtml(message)}</span>
    <button type="button" aria-label="Tutup notifikasi" class="text-white/70 hover:text-white text-xs font-bold px-1">
      ✕
    </button>
  `;

  const removeToast = () => {
    toastEl.style.opacity = '0';
    toastEl.style.transform = 'translateY(-6px)';
    toastEl.style.transition = 'all 0.18s ease';
    setTimeout(() => toastEl.remove(), 180);
  };

  toastEl.querySelector('button').addEventListener('click', removeToast);
  container.appendChild(toastEl);

  setTimeout(removeToast, durationMs);
}
