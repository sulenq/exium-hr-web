// src/shared/constants/dummy-data/ess/cash-advance.dummy.ts

export const DUMMY_ESS_CASH_ADVANCE_SUMMARY = [
  {
    label: "Sisa Pinjaman Aktif",
    value: "Rp 1.500.000",
    helper: "Dipotong otomatis saat payroll",
  },
  {
    label: "Cicilan Bulan Ini",
    value: "Rp 500.000",
    helper: "Periode gajian Jan 2027",
  },
  {
    label: "Limit Tersedia",
    value: "Rp 3.500.000",
    helper: "Maks. 50% gaji pokok",
  },
] as const;

export const DUMMY_ESS_CASH_ADVANCE_ITEMS = [
  {
    id: "bon-1",
    date: "2026-11-10",
    dateLabel: "10 Nov 2026",
    amount: 3000000,
    amountLabel: "Rp 3.000.000",
    tenorMonths: 6,
    tenorLabel: "6 bulan",
    installment: 500000,
    installmentLabel: "Rp 500.000 / bln",
    remainingLabel: "3 / 6 bln",
    reason: "Kebutuhan mendadak keluarga",
    status: "Berjalan",
    colorPalette: "blue",
  },
  {
    id: "bon-2",
    date: "2026-12-28",
    dateLabel: "28 Des 2026",
    amount: 1000000,
    amountLabel: "Rp 1.000.000",
    tenorMonths: 2,
    tenorLabel: "2 bulan",
    installment: 500000,
    installmentLabel: "Rp 500.000 / bln",
    remainingLabel: "0 / 2 bln",
    reason: "Perbaikan kendaraan operasional",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "bon-3",
    date: "2026-06-05",
    dateLabel: "05 Jun 2026",
    amount: 1200000,
    amountLabel: "Rp 1.200.000",
    tenorMonths: 3,
    tenorLabel: "3 bulan",
    installment: 400000,
    installmentLabel: "Rp 400.000 / bln",
    remainingLabel: "Lunas",
    reason: "Biaya pendidikan anak",
    status: "Lunas",
    colorPalette: "green",
  },
];

