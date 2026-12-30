// src/shared/constants/dummy-data/hr/payroll/components.dummy.ts

export const DUMMY_HR_PAYROLL_COMPONENTS_ITEMS = [
  {
    id: "1",
    name: "Gaji Pokok",
    code: "basic_salary",
    calculation: "Tetap",
    type: "Pendapatan",
    colorPalette: "green",
  },
  {
    id: "2",
    name: "Tunjangan Transport",
    code: "transport_allowance",
    calculation: "Harian",
    type: "Pendapatan",
    colorPalette: "green",
  },
  {
    id: "3",
    name: "BPJS Kesehatan (1%)",
    code: "bpjs_kes_emp",
    calculation: "Formula",
    type: "Potongan",
    colorPalette: "red",
  },
  {
    id: "4",
    name: "PPh 21",
    code: "pph21_tax",
    calculation: "Formula",
    type: "Potongan",
    colorPalette: "red",
  },
];
