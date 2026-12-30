// src/features/ess/constants/ess-services.constant.ts

import {
  AnnouncementsSpotIcon,
  BusinessTripSpotIcon,
  CashAdvanceSpotIcon,
  DocumentsSpotIcon,
  LeaveSpotIcon,
  OvertimeSpotIcon,
  PatrolSpotIcon,
  PayslipSpotIcon,
  ReimbursementSpotIcon,
  ShiftSwapSpotIcon,
  TaxDocumentsSpotIcon,
} from "@/features/ess/components/ess-service-icons";
import type { EssServiceItem } from "@/features/ess/types/ess-service.type";

export const ESS_SERVICES: readonly EssServiceItem[] = [
  {
    id: "patrol",
    icon: PatrolSpotIcon,
    title: "Patroli",
    subtitle: "Scan checkpoint",
    to: "/ess/home/patrol",
  },
  {
    id: "leave",
    icon: LeaveSpotIcon,
    title: "Cuti & Izin",
    subtitle: "Ajukan libur",
    to: "/ess/home/leave",
  },
  {
    id: "overtime",
    icon: OvertimeSpotIcon,
    title: "Lembur",
    subtitle: "Jam tambahan",
    to: "/ess/home/overtime",
  },
  {
    id: "shift-swap",
    icon: ShiftSwapSpotIcon,
    title: "Tukar Shift",
    subtitle: "Ganti jadwal",
    to: "/ess/home/shift-swap",
  },
  {
    id: "reimbursements",
    icon: ReimbursementSpotIcon,
    title: "Reimbursement",
    subtitle: "Klaim biaya",
    to: "/ess/home/reimbursements",
  },
  {
    id: "cash-advance",
    icon: CashAdvanceSpotIcon,
    title: "Kas Bon",
    subtitle: "Cicilan potong gaji",
    to: "/ess/home/cash-advance",
  },
  {
    id: "business-trips",
    icon: BusinessTripSpotIcon,
    title: "Dinas",
    subtitle: "Perjalanan kerja",
    to: "/ess/home/business-trips",
  },
  {
    id: "payslips",
    icon: PayslipSpotIcon,
    title: "Slip Gaji",
    subtitle: "Rincian payroll",
    to: "/ess/home/payslips",
  },
  {
    id: "tax-documents",
    icon: TaxDocumentsSpotIcon,
    title: "BPJS & Pajak",
    subtitle: "Iuran & 1721-A1",
    to: "/ess/home/tax-documents",
  },
  {
    id: "documents",
    icon: DocumentsSpotIcon,
    title: "Dokumen",
    subtitle: "Arsip pribadi",
    to: "/ess/home/documents",
  },
  {
    id: "announcements",
    icon: AnnouncementsSpotIcon,
    title: "Pengumuman",
    subtitle: "Info perusahaan",
    to: "/ess/home/announcements",
  },
];

