/**
 * Reactive Pub/Sub State Store (Single Source of Truth)
 * Mengelola state aplikasi dan memberi tahu seluruh komponen UI saat terjadi perubahan.
 */

import { canSelectBill, sanitizeSearchQuery } from '../utils/validator.js';

const initialState = {
  isLoading: true,
  student: null,
  bills: [],
  selectedBillIds: new Set(),
  currentFilter: 'all', // 'all' | 'unpaid' | 'paid'
  searchQuery: '',
  isPaidHistoryExpanded: true,
  isSecurityNoteExpanded: false,
  isModalOpen: false,
  isIdentityVerified: false,
  currentStep: 1, // 1: SELECT, 2: VERIFY, 3: READY
  completedTicket: null
};

let state = { ...initialState, selectedBillIds: new Set() };
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener(state));
}

export function getState() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setInitialData({ student, bills }) {
  state = {
    ...state,
    isLoading: false,
    student,
    bills
  };
  notify();
}

export function toggleBill(billId, forceState) {
  const targetBill = state.bills.find((b) => b.id === billId);
  if (!canSelectBill(targetBill)) return false;

  const nextSelected = new Set(state.selectedBillIds);
  const shouldSelect = typeof forceState === 'boolean' ? forceState : !nextSelected.has(billId);

  if (shouldSelect) {
    nextSelected.add(billId);
  } else {
    nextSelected.delete(billId);
  }

  state = {
    ...state,
    selectedBillIds: nextSelected,
    currentStep: 1
  };
  notify();
  return shouldSelect;
}

export function selectAllActive() {
  const nextSelected = new Set(state.selectedBillIds);
  state.bills.forEach((bill) => {
    if (canSelectBill(bill)) {
      nextSelected.add(bill.id);
    }
  });

  state = {
    ...state,
    selectedBillIds: nextSelected,
    currentStep: 1
  };
  notify();
  return nextSelected.size;
}

export function clearSelection() {
  state = {
    ...state,
    selectedBillIds: new Set(),
    currentStep: 1
  };
  notify();
}

export function setFilter(filterKey) {
  state = {
    ...state,
    currentFilter: filterKey,
    isPaidHistoryExpanded: filterKey === 'paid' ? true : state.isPaidHistoryExpanded
  };
  notify();
}

export function setSearchQuery(rawQuery) {
  state = {
    ...state,
    searchQuery: sanitizeSearchQuery(rawQuery)
  };
  notify();
}

export function togglePaidHistory() {
  state = {
    ...state,
    isPaidHistoryExpanded: !state.isPaidHistoryExpanded
  };
  notify();
}

export function toggleSecurityNote() {
  state = {
    ...state,
    isSecurityNoteExpanded: !state.isSecurityNoteExpanded
  };
  notify();
}

export function openConfirmationModal() {
  if (state.selectedBillIds.size === 0) return;
  state = {
    ...state,
    isModalOpen: true,
    isIdentityVerified: false,
    currentStep: 2
  };
  notify();
}

export function closeConfirmationModal() {
  state = {
    ...state,
    isModalOpen: false,
    isIdentityVerified: false,
    currentStep: state.completedTicket ? 3 : 1
  };
  notify();
}

export function setIdentityVerified(isVerified) {
  state = {
    ...state,
    isIdentityVerified: Boolean(isVerified)
  };
  notify();
}

export function completeCheckout(ticket) {
  state = {
    ...state,
    isModalOpen: false,
    isIdentityVerified: false,
    currentStep: 3,
    completedTicket: ticket
  };
  notify();
}

export function dismissCompletedTicket() {
  state = {
    ...state,
    completedTicket: null,
    currentStep: 1
  };
  notify();
}
