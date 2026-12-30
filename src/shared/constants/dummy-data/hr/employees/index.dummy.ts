// src/shared/constants/dummy-data/hr/employees/index.dummy.ts

export const DUMMY_EMPLOYEE_STATS = [
  { label: "Total Karyawan", value: "128", helper: "Aktif di seluruh cabang" },
  { label: "Karyawan Tetap", value: "94", helper: "PKWTT" },
  { label: "Kontrak & Magang", value: "34", helper: "PKWT & Internship" },
] as const;

export const DUMMY_EMPLOYEE_ITEMS = [
  {
    id: "emp-1",
    nip: "EXM-2024-0101",
    name: "Alya Putri Rahma",
    role: "HR Manager",
    department: "People Operations",
    branch: "Kantor Pusat",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "emp-2",
    nip: "EXM-2024-0108",
    name: "Budi Santoso",
    role: "Payroll Specialist",
    department: "Finance & Payroll",
    branch: "Kantor Pusat",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "emp-3",
    nip: "EXM-2025-0214",
    name: "Citra Lestari",
    role: "Operations Supervisor",
    department: "Operasional",
    branch: "Cabang Bandung",
    status: "Cuti",
    colorPalette: "orange",
  },
  {
    id: "emp-4",
    nip: "EXM-2026-0302",
    name: "Dimas Saputra",
    role: "Software Engineer",
    department: "Teknologi",
    branch: "Kantor Pusat",
    status: "Masa Percobaan",
    colorPalette: "blue",
  },
];
