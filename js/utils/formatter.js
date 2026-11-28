/**
 * Utilitas Pemformatan Mata Uang IDR, Tanggal Akademik, dan Kode Referensi
 */

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDateID(isoDateString) {
  if (!isoDateString) return '-';
  const date = new Date(isoDateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

export function formatDateTimeID(dateObj) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(dateObj) + ' WIB';
}

export function generateReferenceCode(nim) {
  const suffixNim = String(nim || '0000').slice(-4);
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `UMM-KHS-${suffixNim}-${randomDigits}`;
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
