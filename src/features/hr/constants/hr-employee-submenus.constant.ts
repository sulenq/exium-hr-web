// src/features/hr/constants/hr-employee-submenus.constant.ts

import {
  CalendarCheckIcon,
  ClockUserIcon,
  CurrencyCircleDollarIcon,
  FilesIcon,
  FingerprintIcon,
  LaptopIcon,
  UserIcon,
} from "@phosphor-icons/react";

export const EMPLOYEE_SUBMENUS = [
  {
    key: "profile",
    icon: UserIcon,
    title: "Profil & Biodata",
    description: "Data diri, kontak darurat, pendidikan, dan rekening bank.",
  },
  {
    key: "documents",
    icon: FilesIcon,
    title: "Kontrak & Dokumen",
    description: "PKWT/PKWTT, SK mutasi, KTP, NPWP, dan sertifikat.",
  },
  {
    key: "attendance",
    icon: FingerprintIcon,
    title: "Presensi & Jadwal",
    description: "Riwayat hadir, jadwal shift, dan penempatan client site.",
  },
  {
    key: "leave",
    icon: CalendarCheckIcon,
    title: "Cuti & Lembur",
    description: "Kuota cuti, riwayat pengajuan, dan rekap jam lembur.",
  },
  {
    key: "payroll",
    icon: CurrencyCircleDollarIcon,
    title: "Gaji, Slip & Pajak",
    description: "Komponen gaji, riwayat slip, BPJS, dan 1721-A1.",
  },
  {
    key: "assets",
    icon: LaptopIcon,
    title: "Aset Dipegang",
    description: "Perangkat, seragam, HT, atau kartu akses yang dipinjam.",
  },
  {
    key: "activity",
    icon: ClockUserIcon,
    title: "Log Aktivitas Karyawan",
    description: "Riwayat perubahan data, mutasi, login, dan audit tindakan.",
  },
] as const;

