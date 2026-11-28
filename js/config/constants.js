/**
 * Konstanta Global Aplikasi Info KHS UMM (PRD + UX Skill)
 */

export const WORKFLOW_STEPS = [
  {
    id: 1,
    key: 'SELECT',
    label: 'Pilih Tagihan',
    description: 'Centang item aktif yang akan dilunasi'
  },
  {
    id: 2,
    key: 'VERIFY',
    label: 'Validasi Identitas',
    description: 'Konfirmasi Nama, NIM, & rincian biaya'
  },
  {
    id: 3,
    key: 'READY',
    label: 'Tiket Siap ke Bank',
    description: 'Teruskan kode referensi ke portal bank'
  }
];

export const FILTER_OPTIONS = [
  { key: 'all', label: 'Semua Tagihan' },
  { key: 'unpaid', label: 'Belum Lunas' },
  { key: 'paid', label: 'Sudah Lunas (Rp 0)' }
];

export const FEE_CATEGORIES = {
  SPP: {
    label: 'SPP',
    cssClass: 'category-spp'
  },
  DPP: {
    label: 'DPP',
    cssClass: 'category-dpp'
  },
  PRAKTIKUM: {
    label: 'Praktikum',
    cssClass: 'category-praktikum'
  },
  HER: {
    label: 'HER / Perbaikan',
    cssClass: 'category-her'
  }
};

export const BANK_PARTNER_INFO = {
  channelName: 'Virtual Account Bank Mitra UMM (BNI / BRI / Mandiri / BSI)',
  outOfScopeNotice:
    'Sesuai batasan sistem Info KHS (Out of Scope), proses transfer dan otorisasi PIN dilakukan langsung pada aplikasi Mobile Banking atau ATM bank mitra menggunakan NIM / Kode Referensi di atas.'
};
