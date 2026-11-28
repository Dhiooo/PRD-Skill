/**
 * Accessibility & Keyboard Governance Manager (Pillar 7 UX Skill)
 * Mengatur pengumuman screen reader (aria-live), tombol Escape, dan manajemen fokus modal.
 */

import { getState, closeConfirmationModal } from './store.js';

let lastFocusedElementBeforeModal = null;

export function announceToScreenReader(message) {
  const announcer = document.getElementById('sr-live-announcer');
  if (!announcer) return;

  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

export function rememberFocusBeforeModal() {
  lastFocusedElementBeforeModal = document.activeElement;
}

export function restoreFocusAfterModal() {
  if (lastFocusedElementBeforeModal && typeof lastFocusedElementBeforeModal.focus === 'function') {
    lastFocusedElementBeforeModal.focus();
    lastFocusedElementBeforeModal = null;
  }
}

export function initA11yListeners() {
  document.addEventListener('keydown', (event) => {
    const state = getState();

    // Tutup modal konfirmasi dengan tombol Escape
    if (event.key === 'Escape' && state.isModalOpen) {
      event.preventDefault();
      closeConfirmationModal();
      restoreFocusAfterModal();
      announceToScreenReader('Dialog konfirmasi pembayaran ditutup.');
    }

    // Focus trap sederhana saat modal aktif
    if (event.key === 'Tab' && state.isModalOpen) {
      const modalDialog = document.getElementById('confirmation-dialog-box');
      if (!modalDialog) return;

      const focusable = modalDialog.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    }
  });
}
