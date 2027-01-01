// src/shared/constants/dummy-data/hr/attendance/index.dummy.ts

export const DUMMY_HR_ATTENDANCE_STATS = [
  {
    label: "Hadir Hari Ini",
    value: "118",
    helper: "Dari 128 karyawan",
    primary: true,
    badge: "92%",
    badgeColorPalette: "green",
    progress: 92,
    progressColorPalette: "green",
    trend: [
      { value: 112 },
      { value: 115 },
      { value: 114 },
      { value: 119 },
      { value: 117 },
      { value: 116 },
      { value: 118 },
    ],
    trendColor: "green.solid",
  },
  {
    label: "Terlambat",
    value: "6",
    helper: "Melewati batas toleransi",
    valueColorPalette: "orange",
    badge: "-2 vs kemarin",
    badgeColorPalette: "green",
  },
  {
    label: "Cuti / Izin",
    value: "4",
    helper: "Tercatat di sistem",
    valueColorPalette: "blue",
  },
];

export const DUMMY_HR_ATTENDANCE_ITEMS = [
  {
    id: "1",
    employee: "Alya Putri Rahma",
    shift: "Shift Pagi",
    clockIn: "07:55",
    clockOut: "-",
    branch: "Kantor Pusat",
    status: "Hadir",
    colorPalette: "green",
  },
  {
    id: "2",
    employee: "Budi Santoso",
    shift: "Shift Pagi",
    clockIn: "08:11",
    clockOut: "-",
    branch: "Kantor Pusat",
    status: "Terlambat",
    colorPalette: "orange",
  },
  {
    id: "3",
    employee: "Citra Lestari",
    shift: "Cuti Tahunan",
    clockIn: "-",
    clockOut: "-",
    branch: "Cabang Bandung",
    status: "Cuti",
    colorPalette: "blue",
  },
];
