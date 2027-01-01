// src/shared/constants/dummy-data/hr/payroll/index.dummy.ts

export const DUMMY_HR_PAYROLL_STATS = [
  {
    label: "Total Payroll Des 2026",
    value: "Rp 1.08M",
    helper: "128 karyawan",
    primary: true,
    badge: "+2,1% MoM",
    badgeColorPalette: "green",
    trend: [
      { value: 1020 },
      { value: 1035 },
      { value: 1042 },
      { value: 1055 },
      { value: 1061 },
      { value: 1085 },
    ],
  },
  {
    label: "Status Periode",
    value: "Selesai",
    helper: "Dibayar 25 Des 2026",
    valueColorPalette: "green",
    badge: "Lunas",
    badgeColorPalette: "green",
  },
  {
    label: "Periode Berikutnya",
    value: "Jan 2027",
    helper: "Cut-off 20 Jan 2027",
  },
];

export const DUMMY_HR_PAYROLL_ITEMS = [
  {
    id: "1",
    period: "Desember 2026",
    employees: 128,
    totalNet: 1084500000,
    totalNetLabel: "Rp 1.084.500.000",
    paidAt: "25 Des 2026",
    status: "Selesai",
    colorPalette: "green",
  },
  {
    id: "2",
    period: "November 2026",
    employees: 126,
    totalNet: 1061200000,
    totalNetLabel: "Rp 1.061.200.000",
    paidAt: "25 Nov 2026",
    status: "Selesai",
    colorPalette: "green",
  },
];
