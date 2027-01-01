// src/shared/constants/dummy-data/ess/home-stats.dummy.ts

import type { StatSummaryItem } from "@/features/shared/types/stat-card.type";

export const DUMMY_ESS_HOME_STATS: StatSummaryItem[] = [
  {
    label: "Kehadiran Bulan Ini",
    value: "18 / 22",
    helper: "On-time 100% — memenuhi syarat bonus",
    badge: "82%",
    badgeColorPalette: "green",
    progress: 82,
    progressColorPalette: "green",
  },
  {
    label: "Bonus Presensi",
    value: "Rp 200rb",
    helper: "Estimasi penuh jika on-time sebulan",
    primary: true,
    badge: "Eligible",
    badgeColorPalette: "green",
  },
  {
    label: "Sisa Cuti Tahunan",
    value: "8 hari",
    helper: "Berlaku s.d. 31 Des 2026",
    badge: "8 / 12",
    badgeColorPalette: "blue",
    progress: 67,
    progressColorPalette: "blue",
  },
  {
    label: "Skor KPI Kuartal",
    value: "92%",
    helper: "Target minimal 85% • Sangat Baik",
    badge: "+7% vs target",
    badgeColorPalette: "green",
    trend: [{ value: 84 }, { value: 87 }, { value: 89 }, { value: 92 }],
    trendColor: "green.solid",
  },
];
