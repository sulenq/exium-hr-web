// src/features/hr/constants/hr-reports.constant.ts

import {
  CalendarCheckIcon,
  FileTextIcon,
  FingerprintIcon,
} from "@phosphor-icons/react";

export const HR_REPORTS = [
  {
    icon: FingerprintIcon,
    title: "Laporan Kehadiran",
    description: "Rekap hadir, terlambat, alpa, dan durasi kerja per periode.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Cuti & Lembur",
    description: "Rekap penggunaan cuti, izin, dan jam lembur lintas unit.",
  },
  {
    icon: FileTextIcon,
    title: "Penggajian & Pajak",
    description: "Ringkasan payroll, BPJS, PPh 21, dan ekspor CSV/PDF.",
  },
] as const;

