// src/features/hr/constants/employee-edit.constant.ts

import type {
  EmployeeEditFooterSurface,
  EmployeeEditFormValues,
} from "@/features/hr/types/employee-edit.type";
import type { EmployeeRecord } from "@/features/hr/types/employees.type";
import { z } from "zod";

export const EDIT_FOOTER_SURFACE: EmployeeEditFooterSurface = "glass";

export const EDIT_FOOTER_BOTTOM_PX = 16;
export const EDIT_FOOTER_CARD_PAD_PX = 12;
export const EDIT_FOOTER_BUTTON_HEIGHT_PX = 40;
export const EDIT_FOOTER_ROW_GAP_PX = 8;
export const EDIT_FOOTER_CLEARANCE_PX = 16;

export const EDIT_DESKTOP_FOOTER_SCROLL_PB_PX =
  EDIT_FOOTER_BOTTOM_PX +
  EDIT_FOOTER_CARD_PAD_PX * 2 +
  EDIT_FOOTER_BUTTON_HEIGHT_PX +
  EDIT_FOOTER_CLEARANCE_PX;

export const EDIT_MOBILE_FOOTER_SCROLL_PB_PX =
  EDIT_FOOTER_BOTTOM_PX +
  EDIT_FOOTER_CARD_PAD_PX * 2 +
  EDIT_FOOTER_BUTTON_HEIGHT_PX * 2 +
  EDIT_FOOTER_ROW_GAP_PX +
  EDIT_FOOTER_CLEARANCE_PX;

export const EDIT_STEPS = [
  {
    title: "Identitas & Kerja",
    shortDesc: "NIP, status, penempatan",
    helper:
      "NIP, email akun, dan tanggal bergabung bersifat read-only. Perubahan identitas akun dilakukan melalui administrator.",
  },
  {
    title: "Payroll & BPJS",
    shortDesc: "Pajak, bank, BPJS",
    helper:
      "Perbarui data pajak (PPh 21 TER), rekening transfer gaji, dan nomor kepesertaan BPJS.",
  },
  {
    title: "Domisili & Darurat",
    shortDesc: "Alamat & kontak darurat",
    helper:
      "Perbarui alamat tempat tinggal terkini serta kontak darurat aktif karyawan.",
  },
  {
    title: "Pendidikan",
    shortDesc: "Latar belakang & catatan",
    helper:
      "Lengkapi atau koreksi riwayat pendidikan terakhir dan catatan kepegawaian.",
  },
] as const;

export const EDIT_EMPLOYMENT_OPTIONS = [
  { value: "active", label: "Aktif (PKWTT / Tetap)" },
  { value: "probation", label: "PKWT / Masa Percobaan" },
  { value: "on_leave", label: "Cuti Panjang" },
  { value: "inactive", label: "Nonaktif" },
];

export const EDIT_PTKP_OPTIONS = [
  { value: "TK/0", label: "TK/0 — Tidak Kawin" },
  { value: "TK/1", label: "TK/1" },
  { value: "K/0", label: "K/0 — Kawin" },
  { value: "K/1", label: "K/1" },
  { value: "K/2", label: "K/2" },
  { value: "K/3", label: "K/3" },
];

export const EDIT_PAYROLL_SCHEDULE_OPTIONS = [
  { value: "monthly", label: "Bulanan (Tgl 25)" },
  { value: "biweekly", label: "Dua Mingguan" },
  { value: "weekly", label: "Mingguan" },
];

export const EDIT_EDUCATION_OPTIONS = [
  { value: "SMA/SMK", label: "SMA / SMK" },
  { value: "D3", label: "Diploma (D3)" },
  { value: "S1", label: "Sarjana (S1 / D4)" },
  { value: "S2", label: "Magister (S2)" },
];

export const EDIT_RELATION_OPTIONS = [
  { value: "Pasangan", label: "Suami / Istri" },
  { value: "Orang Tua", label: "Orang Tua" },
  { value: "Saudara Kandung", label: "Saudara Kandung" },
  { value: "Lainnya", label: "Lainnya" },
];

export const EMPLOYEE_EDIT_SCHEMA = z.object({
  nip: z.string().trim(),
  name: z.string().trim().min(1, "Nama lengkap wajib diisi."),
  email: z.string().trim(),
  phone: z.string().trim(),
  employmentStatus: z.string().trim().min(1, "Status kerja wajib dipilih."),
  role: z.string().trim().min(1, "Jabatan wajib diisi."),
  department: z.string().trim().min(1, "Divisi / unit wajib diisi."),
  branch: z.string().trim().min(1, "Cabang / client site wajib diisi."),
  joinDate: z.string().trim(),
  contractEndDate: z.string().trim(),
  supervisorName: z.string().trim(),
  ptkpCode: z.string().trim(),
  npwp: z.string().trim(),
  payrollSchedule: z.string().trim(),
  bankName: z.string().trim(),
  bankAccountNumber: z.string().trim(),
  bankAccountHolder: z.string().trim(),
  bpjsKesehatan: z.string().trim(),
  bpjsKetenagakerjaan: z.string().trim(),
  domicileAddress: z.string().trim(),
  city: z.string().trim(),
  postalCode: z.string().trim(),
  emergencyContactName: z.string().trim(),
  emergencyContactRelation: z.string().trim(),
  emergencyContactPhone: z.string().trim(),
  lastEducationLevel: z.string().trim(),
  lastEducationInstitution: z.string().trim(),
  lastEducationMajor: z.string().trim(),
  graduationYear: z.string().trim(),
  notes: z.string().trim(),
});

export function buildEmployeeEditDefaultValues(
  employee: EmployeeRecord,
): EmployeeEditFormValues {
  return {
    nip: employee.nip,
    name: employee.name,
    email: employee.email ?? "",
    phone: employee.phone ?? "",
    employmentStatus: employee.status,
    role: employee.role,
    department: employee.department,
    branch: employee.branch,
    joinDate: employee.joinDate ?? "",
    contractEndDate: employee.contractEndDate ?? "",
    supervisorName: "",
    ptkpCode: employee.ptkpId ?? "TK/0",
    npwp: "",
    payrollSchedule: employee.payrollScheduleId ?? "monthly",
    bankName: "",
    bankAccountNumber: "",
    bankAccountHolder: employee.name,
    bpjsKesehatan: "",
    bpjsKetenagakerjaan: "",
    domicileAddress: "",
    city: "",
    postalCode: "",
    emergencyContactName: "",
    emergencyContactRelation: "",
    emergencyContactPhone: "",
    lastEducationLevel: employee.lastEducationId ?? "",
    lastEducationInstitution: employee.lastEducationInstitution ?? "",
    lastEducationMajor: employee.lastEducationMajor ?? "",
    graduationYear: "",
    notes: "",
  };
}
