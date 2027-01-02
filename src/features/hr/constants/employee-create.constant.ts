// src/features/hr/constants/employee-create.constant.ts

import type {
  EmployeeCreateFooterSurface,
  EmployeeCreateFormValues,
} from "@/features/hr/types/employee-create.type";
import { z } from "zod";

export const CREATE_FOOTER_SURFACE: EmployeeCreateFooterSurface = "glass";

export const CREATE_FOOTER_BOTTOM_PX = 16;
export const CREATE_FOOTER_CARD_PAD_PX = 12;
export const CREATE_FOOTER_BUTTON_HEIGHT_PX = 40;
export const CREATE_FOOTER_ROW_GAP_PX = 8;
export const CREATE_FOOTER_CLEARANCE_PX = 16;

export const CREATE_DESKTOP_FOOTER_SCROLL_PB_PX =
  CREATE_FOOTER_BOTTOM_PX +
  CREATE_FOOTER_CARD_PAD_PX * 2 +
  CREATE_FOOTER_BUTTON_HEIGHT_PX +
  CREATE_FOOTER_CLEARANCE_PX;

export const CREATE_MOBILE_FOOTER_SCROLL_PB_PX =
  CREATE_FOOTER_BOTTOM_PX +
  CREATE_FOOTER_CARD_PAD_PX * 2 +
  CREATE_FOOTER_BUTTON_HEIGHT_PX * 2 +
  CREATE_FOOTER_ROW_GAP_PX +
  CREATE_FOOTER_CLEARANCE_PX;

export const CREATE_STEPS = [
  {
    title: "Identitas & Kerja",
    shortDesc: "Wajib • Hari pertama",
  },
  {
    title: "Payroll & BPJS",
    shortDesc: "Opsional • Pajak & bank",
  },
  {
    title: "Domisili & Darurat",
    shortDesc: "Opsional • Alamat & kontak",
  },
  {
    title: "Pendidikan",
    shortDesc: "Opsional • Latar belakang",
  },
] as const;

export const CREATE_STEP_1_FIELDS: (keyof EmployeeCreateFormValues)[] = [
  "nip",
  "name",
  "nik",
  "email",
  "phone",
  "employmentStatus",
  "role",
  "department",
  "branch",
  "joinDate",
  "contractEndDate",
];

export const CREATE_EMPLOYMENT_OPTIONS = [
  { value: "active", label: "PKWTT (Tetap)" },
  { value: "probation", label: "PKWT / Masa Percobaan" },
];

export const CREATE_PTKP_OPTIONS = [
  { value: "TK/0", label: "TK/0 — Tidak Kawin" },
  { value: "TK/1", label: "TK/1" },
  { value: "K/0", label: "K/0 — Kawin" },
  { value: "K/1", label: "K/1" },
  { value: "K/2", label: "K/2" },
  { value: "K/3", label: "K/3" },
];

export const CREATE_PAYROLL_SCHEDULE_OPTIONS = [
  { value: "monthly", label: "Bulanan (Tgl 25)" },
  { value: "biweekly", label: "Dua Mingguan" },
  { value: "weekly", label: "Mingguan" },
];

export const CREATE_EDUCATION_OPTIONS = [
  { value: "SMA/SMK", label: "SMA / SMK" },
  { value: "D3", label: "Diploma (D3)" },
  { value: "S1", label: "Sarjana (S1 / D4)" },
  { value: "S2", label: "Magister (S2)" },
];

export const CREATE_RELATION_OPTIONS = [
  { value: "Pasangan", label: "Suami / Istri" },
  { value: "Orang Tua", label: "Orang Tua" },
  { value: "Saudara Kandung", label: "Saudara Kandung" },
  { value: "Lainnya", label: "Lainnya" },
];

export const EMPLOYEE_CREATE_SCHEMA = z
  .object({
    avatarUrl: z.string().trim(),
    nip: z.string().trim().min(1, "NIP wajib diisi."),
    name: z.string().trim().min(1, "Nama lengkap sesuai KTP wajib diisi."),
    nik: z
      .string()
      .trim()
      .regex(/^\d{16}$/, "NIK KTP wajib 16 digit angka."),
    email: z
      .string()
      .trim()
      .email("Format email tidak valid.")
      .or(z.literal("")),
    phone: z.string().trim().min(8, "Nomor telepon wajib diisi."),
    employmentStatus: z.string().trim().min(1, "Status kerja wajib dipilih."),
    role: z.string().trim().min(1, "Jabatan wajib diisi."),
    department: z.string().trim().min(1, "Divisi / unit wajib diisi."),
    branch: z.string().trim().min(1, "Cabang / client site wajib diisi."),
    joinDate: z.string().trim().min(1, "Tanggal bergabung wajib diisi."),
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
  })
  .refine(
    (data) =>
      data.employmentStatus !== "probation" || data.contractEndDate.length > 0,
    {
      message: "Tanggal akhir kontrak wajib diisi untuk PKWT / Probation.",
      path: ["contractEndDate"],
    },
  );

export const EMPLOYEE_CREATE_DEFAULT_VALUES: EmployeeCreateFormValues = {
  avatarUrl: "",
  nip: "",
  name: "",
  nik: "",
  email: "",
  phone: "",
  employmentStatus: "probation",
  role: "",
  department: "",
  branch: "",
  joinDate: "",
  contractEndDate: "",
  supervisorName: "",
  ptkpCode: "TK/0",
  npwp: "",
  payrollSchedule: "monthly",
  bankName: "",
  bankAccountNumber: "",
  bankAccountHolder: "",
  bpjsKesehatan: "",
  bpjsKetenagakerjaan: "",
  domicileAddress: "",
  city: "",
  postalCode: "",
  emergencyContactName: "",
  emergencyContactRelation: "",
  emergencyContactPhone: "",
  lastEducationLevel: "",
  lastEducationInstitution: "",
  lastEducationMajor: "",
  graduationYear: "",
  notes: "",
};
