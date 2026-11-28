/**
 * Komponen Breadcrumb & 3-Step Transaction Progress Stepper (Pillar 1 UX Skill)
 */

import { WORKFLOW_STEPS } from '../config/constants.js';

export function renderStepperHeader(state) {
  const root = document.getElementById('stepper-header-root');
  if (!root) return;

  const activeStep = state.currentStep || 1;

  const stepsHtml = WORKFLOW_STEPS.map((step, idx) => {
    const isCompleted = step.id < activeStep;
    const isCurrent = step.id === activeStep;

    const circleClass = isCompleted
      ? 'bg-emerald-600 text-white border-emerald-600'
      : isCurrent
        ? 'bg-umm-maroon text-white border-umm-maroon ring-4 ring-red-100'
        : 'bg-white text-slate-400 border-slate-300';

    const titleClass = isCompleted
      ? 'text-emerald-800 font-bold'
      : isCurrent
        ? 'text-umm-maroon font-bold'
        : 'text-slate-500 font-medium';

    const connectorHtml =
      idx < WORKFLOW_STEPS.length - 1
        ? `<div class="hidden sm:block flex-1 h-0.5 mx-3 ${isCompleted ? 'bg-emerald-500' : 'bg-slate-200'}"></div>`
        : '';

    return `
      <div class="flex items-center ${idx < WORKFLOW_STEPS.length - 1 ? 'flex-1' : ''}">
        <div class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shrink-0 transition ${circleClass}">
            ${isCompleted ? '✓' : step.id}
          </div>
          <div>
            <p class="text-xs sm:text-sm leading-tight ${titleClass}">${step.label}</p>
            <p class="text-[11px] text-slate-400 hidden lg:block">${step.description}</p>
          </div>
        </div>
        ${connectorHtml}
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <div class="bg-white border-b border-slate-200">
      <div class="app-container py-3 space-y-3">
        <!-- Breadcrumb -->
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <nav aria-label="Breadcrumb" class="flex items-center gap-1.5">
            <span>Beranda</span>
            <span>/</span>
            <span>Keuangan</span>
            <span>/</span>
            <span class="font-semibold text-umm-maroon">Pembayaran Tagihan Akademik</span>
          </nav>
          <span class="text-[11px] font-medium text-slate-500">
            Mode Eksperimen: <strong class="text-slate-700">PRD + UX Skill</strong>
          </span>
        </div>

        <!-- 3-Step Visual Stepper -->
        <div class="bg-slate-50/90 border border-slate-200/80 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          ${stepsHtml}
        </div>
      </div>
    </div>
  `;
}
