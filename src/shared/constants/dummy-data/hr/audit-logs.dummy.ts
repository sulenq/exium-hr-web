// src/shared/constants/dummy-data/hr/audit-logs.dummy.ts

export const DUMMY_HR_AUDIT_LOGS_ITEMS = [
  {
    id: "al-1",
    timestamp: "2026-12-30 14:12",
    actor: "Alya Putri Rahma",
    module: "Payroll",
    action: "Mengubah komponen gaji Budi Santoso",
    severity: "Sensitif",
    colorPalette: "red",
  },
  {
    id: "al-2",
    timestamp: "2026-12-30 10:45",
    actor: "Budi Santoso",
    module: "Karyawan",
    action: "Menyetujui perubahan alamat Dimas Saputra",
    severity: "Info",
    colorPalette: "blue",
  },
  {
    id: "al-3",
    timestamp: "2026-12-29 17:02",
    actor: "Sistem",
    module: "Presensi",
    action: "Sinkronisasi 14 log patroli offline dari Site Klien A",
    severity: "Info",
    colorPalette: "neutral",
  },
];
