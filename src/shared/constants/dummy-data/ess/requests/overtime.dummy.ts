// src/shared/constants/dummy-data/ess/requests/overtime.dummy.ts

import type { StatSummaryItem } from "@/features/shared/types/stat-card.type";

export const DUMMY_OVERTIME_SUMMARY: StatSummaryItem[] = [
  {
    label: "Total Bulan Ini",
    value: "6 jam",
    helper: "3 pengajuan",
    primary: true,
    badge: "+2j MoM",
    badgeColorPalette: "blue",
    trend: [{ value: 1 }, { value: 2 }, { value: 1 }, { value: 2 }],
    trendColor: "blue.solid",
  },
  {
    label: "Disetujui",
    value: "4 jam",
    helper: "Siap masuk payroll",
    valueColorPalette: "green",
    badge: "67%",
    badgeColorPalette: "green",
  },
  {
    label: "Menunggu",
    value: "2 jam",
    helper: "Review atasan",
    valueColorPalette: "orange",
    badge: "Pending",
    badgeColorPalette: "orange",
  },
];

export const DUMMY_OVERTIME_REQUESTS = [
  {
    id: "ot-1",
    date: "2026-12-29",
    dateLabel: "Sen, 29 Des 2026",
    timeRange: "16:30 – 18:30",
    hours: 2,
    note: "Penyelesaian laporan bulanan",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "ot-2",
    date: "2026-12-17",
    dateLabel: "Rab, 17 Des 2026",
    timeRange: "16:00 – 18:00",
    hours: 2,
    note: "Backup operasional unit",
    status: "Disetujui",
    colorPalette: "green",
  },
  {
    id: "ot-3",
    date: "2026-12-04",
    dateLabel: "Kam, 4 Des 2026",
    timeRange: "16:00 – 18:00",
    hours: 2,
    note: "Migrasi data internal",
    status: "Disetujui",
    colorPalette: "green",
  },
];
