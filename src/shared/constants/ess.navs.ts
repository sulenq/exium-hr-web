// src/shared/constants/ess.navs.ts

import type { NavItem } from "@/shared/types/nav.type";
import {
  AirplaneTakeoffIcon,
  ArrowsLeftRightIcon,
  BellIcon,
  CalendarCheckIcon,
  CalendarDotsIcon,
  ClockCountdownIcon,
  FileTextIcon,
  FilesIcon,
  HandCoinsIcon,
  HouseIcon,
  IdentificationBadgeIcon,
  MegaphoneIcon,
  NotebookIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  UserIcon,
  WalletIcon,
} from "@phosphor-icons/react";

const P1_FLAG = { label: "P1", colorPalette: "orange" } as const;
const P2_FLAG = { label: "P2", colorPalette: "neutral" } as const;

export const ESS_NAVS = {
  // Primary Snackbar / Rail items
  ess_home: {
    icon: HouseIcon,
    title: "Beranda",
    pathname: "/ess/home",
  },
  ess_attendance: {
    icon: IdentificationBadgeIcon,
    title: "Presensi",
    pathname: "/ess/attendance",
  },
  ess_my_schedule: {
    icon: CalendarDotsIcon,
    title: "Jadwal Saya",
    pathname: "/ess/schedules",
  },
  ess_notifications: {
    icon: BellIcon,
    title: "Notifikasi",
    pathname: "/ess/notifications",
  },
  ess_profile: {
    icon: UserIcon,
    title: "Profil Saya",
    pathname: "/ess/profile",
  },

  // Services hosted inside Beranda (/ess/home/*) — keeps `ess_home` active
  ess_payslips: {
    icon: ReceiptIcon,
    title: "Slip Gaji",
    pathname: "/ess/home/payslips",
  },
  ess_requests: {
    icon: NotebookIcon,
    title: "Pengajuan",
    pathname: "/ess/home/leave",
    flag: P1_FLAG,
  },
  ess_request_leave: {
    icon: CalendarCheckIcon,
    title: "Cuti & Izin",
    pathname: "/ess/home/leave",
    flag: P1_FLAG,
  },
  ess_request_overtime: {
    icon: ClockCountdownIcon,
    title: "Lembur",
    pathname: "/ess/home/overtime",
    flag: P1_FLAG,
  },
  ess_request_shift_swap: {
    icon: ArrowsLeftRightIcon,
    title: "Tukar Shift",
    pathname: "/ess/home/shift-swap",
    flag: P1_FLAG,
  },
  ess_reimbursements: {
    icon: WalletIcon,
    title: "Reimbursement",
    pathname: "/ess/home/reimbursements",
    flag: P1_FLAG,
  },
  ess_cash_advance: {
    icon: HandCoinsIcon,
    title: "Kas Bon",
    pathname: "/ess/home/cash-advance",
    flag: P1_FLAG,
  },
  ess_business_trips: {
    icon: AirplaneTakeoffIcon,
    title: "Perjalanan Dinas",
    pathname: "/ess/home/business-trips",
    flag: P2_FLAG,
  },
  ess_patrol: {
    icon: ShieldCheckIcon,
    title: "Patroli / Checkpoint",
    pathname: "/ess/home/patrol",
  },
  ess_tax_documents: {
    icon: FileTextIcon,
    title: "BPJS & Pajak",
    pathname: "/ess/home/tax-documents",
    flag: P1_FLAG,
  },
  ess_documents: {
    icon: FilesIcon,
    title: "Dokumen",
    pathname: "/ess/home/documents",
  },
  ess_announcements: {
    icon: MegaphoneIcon,
    title: "Pengumuman",
    pathname: "/ess/home/announcements",
  },
} as const satisfies Record<string, NavItem>;
