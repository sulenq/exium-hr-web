// src/shared/constants/dummy-data/hr/leave/index.dummy.ts

export const DUMMY_HR_LEAVE_STATS = [
  {
    label: "Pengajuan Menunggu",
    value: "5",
    helper: "Perlu tindakan HR/Atasan",
  },
  { label: "Sedang Cuti Hari Ini", value: "4", helper: "Karyawan aktif" },
  { label: "Disetujui Bulan Ini", value: "19", helper: "Cuti & izin" },
] as const;

export const DUMMY_HR_LEAVE_ITEMS = [
  {
    id: "1",
    employee: "Alya Putri Rahma",
    type: "Cuti Tahunan",
    dateRange: "12 – 13 Jan 2027",
    days: 2,
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "2",
    employee: "Citra Lestari",
    type: "Cuti Sakit",
    dateRange: "29 Des 2026",
    days: 1,
    status: "Disetujui",
    colorPalette: "green",
  },
];
