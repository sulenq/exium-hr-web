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
  FingerprintIcon,
  HouseIcon,
  MegaphoneIcon,
  NotebookIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  UserIcon,
  WalletIcon,
} from "@phosphor-icons/react";

export const ESS_NAVS = {
  ess_home: {
    icon: HouseIcon,
    title: "Beranda",
    pathname: "/ess",
  },
  ess_attendance: {
    icon: FingerprintIcon,
    title: "Presensi",
    pathname: "/ess/attendance",
  },
  ess_my_schedule: {
    icon: CalendarDotsIcon,
    title: "Jadwal Saya",
    pathname: "/ess/schedules",
  },
  ess_requests: {
    icon: NotebookIcon,
    title: "Pengajuan",
    pathname: "/ess/requests/leave",
  },
  ess_request_leave: {
    icon: CalendarCheckIcon,
    title: "Cuti & Izin",
    pathname: "/ess/requests/leave",
  },
  ess_request_overtime: {
    icon: ClockCountdownIcon,
    title: "Lembur",
    pathname: "/ess/requests/overtime",
  },
  ess_request_shift_swap: {
    icon: ArrowsLeftRightIcon,
    title: "Tukar Shift",
    pathname: "/ess/requests/shift-swap",
  },
  ess_payslips: {
    icon: ReceiptIcon,
    title: "Slip Gaji",
    pathname: "/ess/payslips",
  },
  ess_documents: {
    icon: FilesIcon,
    title: "Dokumen",
    pathname: "/ess/documents",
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
  ess_reimbursements: {
    icon: WalletIcon,
    title: "Reimbursement",
    pathname: "/ess/reimbursements",
  },
  ess_business_trips: {
    icon: AirplaneTakeoffIcon,
    title: "Perjalanan Dinas",
    pathname: "/ess/business-trips",
  },
  ess_patrol: {
    icon: ShieldCheckIcon,
    title: "Patroli / Checkpoint",
    pathname: "/ess/patrol",
  },
  ess_tax_documents: {
    icon: FileTextIcon,
    title: "BPJS & Pajak",
    pathname: "/ess/tax-documents",
  },
  ess_announcements: {
    icon: MegaphoneIcon,
    title: "Pengumuman",
    pathname: "/ess/announcements",
  },
} as const satisfies Record<string, NavItem>;
