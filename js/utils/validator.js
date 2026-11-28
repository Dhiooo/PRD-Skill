/**
 * Lapisan Penjaga Integritas & Validasi Aturan Bisnis PRD
 * Menjamin FR-01, FR-03, FR-04, AC-02, AC-03, dan AC-07 selalu terpenuhi.
 */

export function canSelectBill(bill) {
  if (!bill || typeof bill.sisaKekurangan !== 'number') return false;
  return bill.sisaKekurangan > 0;
}

export function canProceedToConfirmation(selectedBills) {
  if (!Array.isArray(selectedBills) || selectedBills.length === 0) return false;
  const total = selectedBills.reduce((sum, item) => sum + item.sisaKekurangan, 0);
  return total > 0 && selectedBills.every((item) => item.sisaKekurangan > 0);
}

export function canConfirmBankRedirect(selectedBills, isIdentityVerified) {
  return canProceedToConfirmation(selectedBills) && isIdentityVerified === true;
}

export function sanitizeSearchQuery(rawInput) {
  return String(rawInput || '').trim().slice(0, 60);
}
