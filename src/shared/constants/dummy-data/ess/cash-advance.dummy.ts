// src/shared/constants/dummy-data/ess/cash-advance.dummy.ts

import type { StatSummaryItem } from "@/features/shared/types/stat-card.type";

export const DUMMY_ESS_CASH_ADVANCE_SUMMARY: StatSummaryItem[] = [
  {
    label: "Sisa Pinjaman Aktif",
    value: "Rp 1.500.000",
    helper: "Terbayar Rp 500rb dari Rp 2.000.000",
    primary: true,
    badge: "25% lunas",
    badgeColorPalette: "blue",
    progress: 25,
    progressColorPalette: "blue",
  },
  {
    label: "Cicilan Bulan Ini",
    value: "Rp 500.000",
    helper: "Periode gajian Jan 2027",
    badge: "Potong tgl 25",
    badgeColorPalette: "neutral",
  },
  {
    label: "Limit Tersedia",
    value: "Rp 3.500.000",
    helper: "Maks. 50% gaji pokok",
    progress: 70,
    progressColorPalette: "green",
  },
];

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
