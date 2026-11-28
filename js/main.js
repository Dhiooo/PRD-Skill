/**
 * Entry Point Utama Aplikasi Info KHS UMM (Versi PRD + UX Skill)
 * Menghubungkan State Store, Billing Service, A11y Manager, dan seluruh komponen UI.
 */

import { subscribe, getState, setInitialData } from './core/store.js';
import { fetchStudentBillingData } from './core/billingService.js';
import { initA11yListeners } from './core/a11yManager.js';

import { renderNavbarHeader } from './components/navbarHeader.js';
import { renderStudentTrustCard } from './components/studentTrustCard.js';
import { renderBillingList } from './components/billingList.js';
import { renderSummaryDrawer } from './components/summaryDrawer.js';
import { renderBankTicket, renderConfirmModal } from './components/confirmModal.js';

function updateToastContainerPosition() {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const navbar = document.getElementById('navbar-header-root');
  const navBottom = navbar ? navbar.getBoundingClientRect().bottom : 0;
  const dynamicTop = Math.max(16, Math.round(navBottom + 12));

  toastContainer.style.top = `${dynamicTop}px`;
}

function renderApplication(state) {
  renderNavbarHeader(state);
  updateToastContainerPosition();

  const skeletonEl = document.getElementById('loading-skeleton');
  const appContentEl = document.getElementById('app-content');

  if (state.isLoading) {
    skeletonEl?.classList.remove('hidden');
    appContentEl?.classList.add('hidden');
    return;
  }

  skeletonEl?.classList.add('hidden');
  appContentEl?.classList.remove('hidden');

  renderBankTicket(state);
  renderStudentTrustCard(state);
  renderBillingList(state);
  renderSummaryDrawer(state);
  renderConfirmModal(state);
}

async function bootstrap() {
  initA11yListeners();

  // Sinkronkan posisi vertikal toast secara dinamis saat halaman di-scroll atau di-resize
  window.addEventListener('scroll', updateToastContainerPosition, { passive: true });
  window.addEventListener('resize', updateToastContainerPosition, { passive: true });

  // Render kerangka awal (navbar + skeleton loader)
  renderApplication(getState());

  // Berlangganan setiap perubahan state reaktif
  subscribe((nextState) => {
    renderApplication(nextState);
  });

  // Simulasi penarikan data mahasiswa & tagihan (FR-05)
  const payload = await fetchStudentBillingData();
  setInitialData(payload);
}

document.addEventListener('DOMContentLoaded', bootstrap);