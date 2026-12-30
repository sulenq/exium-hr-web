// src/features/hr/constants/hr-overview.constant.ts

import {
  CalendarDotsIcon,
  CurrencyCircleDollarIcon,
  DatabaseIcon,
  UsersIcon,
} from "@phosphor-icons/react";

export const HR_OVERVIEW_ITEMS = [
  {
    icon: UsersIcon,
    title: "Karyawan",
    description: "Direktori, mutasi, permintaan ubah data, dan dokumen.",
  },
  {
    icon: CalendarDotsIcon,
    title: "Waktu & Kehadiran",
    description: "Presensi, jadwal shift, cuti, izin, dan lembur.",
  },
  {
    icon: CurrencyCircleDollarIcon,
    title: "Penggajian",
    description: "Run payroll, THR & bonus, komponen gaji, dan potongan.",
  },
  {
    icon: DatabaseIcon,
    title: "Master Data",
    description:
      "Organisasi, role & approval, kebijakan waktu, dan tabel lookup.",
  },
] as const;

