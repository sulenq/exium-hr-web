// src/shared/constants/dummy-data/hr/payroll/index.dummy.ts

export const DUMMY_HR_PAYROLL_STATS = [
  {
    label: "Total Payroll Des 2026",
    value: "Rp 1.08M",
    helper: "128 karyawan",
  },
  { label: "Status Periode", value: "Selesai", helper: "Dibayar 25 Des 2026" },
  {
    label: "Periode Berikutnya",
    value: "Jan 2027",
    helper: "Cut-off 20 Jan 2027",
  },
] as const;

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
