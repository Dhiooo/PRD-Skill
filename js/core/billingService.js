/**
 * Billing Service Layer
 * Menangani simulasi GET API, pengelompokan semester, kalkulasi kategori dana,
 * dan pembentukan tiket kesiapan transfer bank.
 */

import { MOCK_STUDENT_BILLING_DATA } from '../data/mockBillingData.js';
import { FEE_CATEGORIES } from '../config/constants.js';
import { generateReferenceCode, formatDateTimeID } from '../utils/formatter.js';

export function fetchStudentBillingData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(MOCK_STUDENT_BILLING_DATA));
    }, 280);
  });
}

export function getSelectedBills(bills, selectedBillIds) {
  return bills.filter((bill) => selectedBillIds.has(bill.id) && bill.sisaKekurangan > 0);
}

export function filterAndGroupBills(bills, currentFilter, searchQuery) {
  const normalizedQuery = searchQuery.toLowerCase();

  const filtered = bills.filter((bill) => {
    const matchesStatus =
      currentFilter === 'unpaid'
        ? bill.sisaKekurangan > 0
        : currentFilter === 'paid'
          ? bill.sisaKekurangan === 0
          : true;

    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;

    return (
      bill.jenisBiaya.toLowerCase().includes(normalizedQuery) ||
      bill.periode.toLowerCase().includes(normalizedQuery) ||
      bill.kodeTagihan.toLowerCase().includes(normalizedQuery)
    );
  });

  return {
    activeBills: filtered.filter((b) => b.sisaKekurangan > 0),
    paidBills: filtered.filter((b) => b.sisaKekurangan === 0),
    totalFilteredCount: filtered.length
  };
}

export function calculateSummaryMetrics(bills, selectedBillIds) {
  const selectedBills = getSelectedBills(bills, selectedBillIds);
  const selectedTotal = selectedBills.reduce((sum, bill) => sum + bill.sisaKekurangan, 0);

  const totalUnpaidAll = bills
    .filter((b) => b.sisaKekurangan > 0)
    .reduce((sum, b) => sum + b.sisaKekurangan, 0);

  const activeCountAll = bills.filter((b) => b.sisaKekurangan > 0).length;
  const paidCountAll = bills.filter((b) => b.sisaKekurangan === 0).length;

  // Rincian subtotal berdasarkan kategori biaya (SPP, DPP, Praktikum, HER)
  const categoryMap = new Map();
  selectedBills.forEach((bill) => {
    const prev = categoryMap.get(bill.kategori) || 0;
    categoryMap.set(bill.kategori, prev + bill.sisaKekurangan);
  });

  const categoryBreakdown = Array.from(categoryMap.entries()).map(([catKey, subtotal]) => ({
    key: catKey,
    label: FEE_CATEGORIES[catKey]?.label || catKey,
    cssClass: FEE_CATEGORIES[catKey]?.cssClass || 'category-spp',
    subtotal
  }));

  return {
    selectedBills,
    selectedCount: selectedBills.length,
    selectedTotal,
    totalUnpaidAll,
    activeCountAll,
    paidCountAll,
    categoryBreakdown
  };
}

export function createBankReadinessTicket(student, selectedBills) {
  const grandTotal = selectedBills.reduce((sum, bill) => sum + bill.sisaKekurangan, 0);

  return {
    referenceCode: generateReferenceCode(student.nim),
    validatedAt: formatDateTimeID(new Date()),
    student: { ...student },
    items: selectedBills.map((b) => ({
      id: b.id,
      kodeTagihan: b.kodeTagihan,
      periode: b.periode,
      kategori: b.kategori,
      jenisBiaya: b.jenisBiaya,
      nominal: b.sisaKekurangan
    })),
    grandTotal
  };
}
