/**
 * Dataset Simulasi Mahasiswa & Rincian Tagihan Multi-Semester UMM
 * Digunakan untuk simulasi penarikan data (GET) dari Biro Keuangan UMM (FR-05).
 */

export const MOCK_STUDENT_BILLING_DATA = {
  student: {
    nama: 'Riki Pratama',
    nim: '202310370311001',
    jurusan: 'Informatika',
    fakultas: 'Fakultas Teknik',
    angkatan: '2023',
    statusAkademik: 'Aktif — Semester 7'
  },
  bills: [
    // Semester 7 — Tagihan Aktif (Sisa Kekurangan > Rp 0)
    {
      id: 'BILL-20261-SPP-UTS',
      kodeTagihan: 'INV/20261/SPP-01',
      periode: '2026/2027 Ganjil (Sem 7)',
      semesterGroup: 'active',
      kategori: 'SPP',
      jenisBiaya: 'SPP Semester 7 - UTS',
      jatuhTempo: '2026-11-15',
      totalTagihan: 2250000,
      terbayar: 0,
      sisaKekurangan: 2250000
    },
    {
      id: 'BILL-20261-SPP-UAS',
      kodeTagihan: 'INV/20261/SPP-02',
      periode: '2026/2027 Ganjil (Sem 7)',
      semesterGroup: 'active',
      kategori: 'SPP',
      jenisBiaya: 'SPP Semester 7 - UAS',
      jatuhTempo: '2027-01-10',
      totalTagihan: 2250000,
      terbayar: 0,
      sisaKekurangan: 2250000
    },
    {
      id: 'BILL-20261-DPP',
      kodeTagihan: 'INV/20261/DPP-04',
      periode: '2026/2027 Ganjil (Sem 7)',
      semesterGroup: 'active',
      kategori: 'DPP',
      jenisBiaya: 'DPP (Dana Pengembangan Pendidikan) - Angsuran 4',
      jatuhTempo: '2026-12-20',
      totalTagihan: 3000000,
      terbayar: 0,
      sisaKekurangan: 3000000
    },
    {
      id: 'BILL-20261-PRK-PKPL',
      kodeTagihan: 'INV/20261/PRK-07',
      periode: '2026/2027 Ganjil (Sem 7)',
      semesterGroup: 'active',
      kategori: 'PRAKTIKUM',
      jenisBiaya: 'Praktikum Penjaminan Kualitas Perangkat Lunak (Semester 7)',
      jatuhTempo: '2026-12-05',
      totalTagihan: 300000,
      terbayar: 0,
      sisaKekurangan: 300000
    },

    // Semester 5 & 6 — Riwayat Tagihan Lunas (Sisa Kekurangan === Rp 0)
    {
      id: 'BILL-20252-SPP',
      kodeTagihan: 'INV/20252/SPP-FULL',
      periode: '2025/2026 Genap (Sem 6)',
      semesterGroup: 'history',
      kategori: 'SPP',
      jenisBiaya: 'SPP Semester 6 - UTS & UAS',
      jatuhTempo: '2026-06-15',
      totalTagihan: 4500000,
      terbayar: 4500000,
      sisaKekurangan: 0
    },
    {
      id: 'BILL-20252-HER',
      kodeTagihan: 'INV/20252/HER-01',
      periode: '2025/2026 Genap (Sem 6)',
      semesterGroup: 'history',
      kategori: 'HER',
      jenisBiaya: 'HER / Ujian Perbaikan Basis Data (Semester 6)',
      jatuhTempo: '2026-07-10',
      totalTagihan: 150000,
      terbayar: 150000,
      sisaKekurangan: 0
    },
    {
      id: 'BILL-20251-SPP',
      kodeTagihan: 'INV/20251/SPP-FULL',
      periode: '2025/2026 Ganjil (Sem 5)',
      semesterGroup: 'history',
      kategori: 'SPP',
      jenisBiaya: 'SPP Semester 5 - UTS & UAS',
      jatuhTempo: '2026-01-12',
      totalTagihan: 4500000,
      terbayar: 4500000,
      sisaKekurangan: 0
    },
    {
      id: 'BILL-20251-PRK',
      kodeTagihan: 'INV/20251/PRK-05',
      periode: '2025/2026 Ganjil (Sem 5)',
      semesterGroup: 'history',
      kategori: 'PRAKTIKUM',
      jenisBiaya: 'Praktikum Pemrograman Web (Semester 5)',
      jatuhTempo: '2025-12-10',
      totalTagihan: 350000,
      terbayar: 350000,
      sisaKekurangan: 0
    }
  ]
};
