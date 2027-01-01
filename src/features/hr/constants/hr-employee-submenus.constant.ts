// src/features/hr/constants/hr-employee-submenus.constant.ts

import type {
  HrEmployeeSubmenuGroup,
  HrEmployeeSubmenuItem,
} from "@/features/hr/types/hr-employee-detail.type";
import {
  ArrowsLeftRightIcon,
  BriefcaseIcon,
  CalendarCheckIcon,
  CertificateIcon,
  ClockUserIcon,
  CurrencyCircleDollarIcon,
  FilesIcon,
  GraduationCapIcon,
  HandCoinsIcon,
  HeartIcon,
  IdentificationBadgeIcon,
  LaptopIcon,
  TargetIcon,
  TimerIcon,
  UserIcon,
  WalletIcon,
} from "@phosphor-icons/react";

export const EMPLOYEE_SUBMENU_GROUPS: readonly HrEmployeeSubmenuGroup[] = [
  // Daily / most frequently accessed
  {
    key: "daily",
    title: "Utama & Harian",
    items: [
      {
        key: "profile",
        icon: UserIcon,
        colorPalette: "blue",
        title: "Profil & Biodata",
        description: "Data diri, KTP/KK, domisili, dan rekening bank.",
      },
      {
        key: "employment",
        icon: BriefcaseIcon,
        colorPalette: "indigo",
        title: "Kepegawaian & Jabatan",
        description: "NIP, status kerja, jabatan, divisi, cabang, dan atasan.",
      },
      {
        key: "attendance",
        icon: IdentificationBadgeIcon,
        colorPalette: "jade",
        title: "Presensi & Jadwal",
        description:
          "Riwayat hadir, pola shift, keterlambatan, dan lokasi site.",
      },
      {
        key: "leave",
        icon: CalendarCheckIcon,
        colorPalette: "sky",
        title: "Cuti & Izin",
        description:
          "Kuota cuti tahunan, riwayat pengajuan, dan saldo terbawa.",
      },
      {
        key: "overtime",
        icon: TimerIcon,
        colorPalette: "yellow",
        title: "Lembur",
        description: "Rekap jam lembur, SPL, dan status persetujuan.",
      },
    ],
  },
  // Monthly / periodic operations
  {
    key: "compensation",
    title: "Kompensasi & Dokumen",
    items: [
      {
        key: "payroll",
        icon: CurrencyCircleDollarIcon,
        colorPalette: "green",
        title: "Gaji, Slip & Pajak",
        description:
          "Struktur gaji, komponen, riwayat slip, BPJS, dan 1721-A1.",
      },
      {
        key: "documents",
        icon: FilesIcon,
        colorPalette: "orange",
        title: "Kontrak & Dokumen",
        description: "PKWT/PKWTT, SK, KTP, NPWP, dan dokumen ber-masa berlaku.",
      },
      {
        key: "reimbursements",
        icon: WalletIcon,
        colorPalette: "gold",
        title: "Klaim & Perjalanan Dinas",
        description: "Riwayat reimbursement medis/operasional dan SPPD.",
      },
      {
        key: "loans",
        icon: HandCoinsIcon,
        colorPalette: "red",
        title: "Kas Bon & Potongan",
        description: "Pinjaman aktif, tenor cicilan, dan potongan payroll.",
      },
    ],
  },
  // Event-driven / evaluation & qualifications
  {
    key: "growth",
    title: "Kinerja & Pengembangan",
    items: [
      {
        key: "performance",
        icon: TargetIcon,
        colorPalette: "lavender",
        title: "Kinerja & Disiplin",
        description:
          "Evaluasi KPI, penghargaan, teguran, dan surat peringatan.",
      },
      {
        key: "career",
        icon: ArrowsLeftRightIcon,
        colorPalette: "teal",
        title: "Riwayat Karir & Mutasi",
        description: "Promosi, rotasi, mutasi unit, dan penyesuaian grade.",
      },
      {
        key: "licenses",
        icon: CertificateIcon,
        colorPalette: "purple",
        title: "Sertifikasi & Lisensi",
        description:
          "Diklat, sertifikat profesi, STR/SIP, dan pengingat expired.",
      },
    ],
  },
  // Static / infrequent & audit
  {
    key: "personal",
    title: "Data Pribadi & Audit",
    items: [
      {
        key: "family",
        icon: HeartIcon,
        colorPalette: "pink",
        title: "Keluarga & Kontak Darurat",
        description: "Pasangan/anak, tanggungan PTKP, dan kontak darurat.",
      },
      {
        key: "education",
        icon: GraduationCapIcon,
        colorPalette: "cyan",
        title: "Pendidikan & Kompetensi",
        description: "Riwayat pendidikan formal, keahlian, dan bahasa.",
      },
      {
        key: "assets",
        icon: LaptopIcon,
        colorPalette: "neutral",
        title: "Aset Dipegang",
        description: "Perangkat, seragam, HT, kartu akses, dan berita acara.",
      },
      {
        key: "activity",
        icon: ClockUserIcon,
        colorPalette: "salmon",
        title: "Log Aktivitas Karyawan",
        description:
          "Riwayat perubahan data, mutasi, login, dan audit tindakan.",
      },
    ],
  },
];

export const EMPLOYEE_SUBMENUS: readonly HrEmployeeSubmenuItem[] =
  EMPLOYEE_SUBMENU_GROUPS.flatMap((group) => group.items);
