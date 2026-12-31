// src/features/hr/constants/employee-onboarding.constant.ts

import type {
  EmployeeOnboardingFooterSurface,
  EmployeeOnboardingFormValues,
} from "@/features/hr/types/employee-submenus.type";
import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";
import { z } from "zod";

// Swap to "glass" | "frosted" | "solid" to test footer surface styles
export const ONBOARDING_FOOTER_SURFACE: EmployeeOnboardingFooterSurface =
  "glass";

export const ONBOARDING_FOOTER_SURFACE_STYLES: Record<
  EmployeeOnboardingFooterSurface,
  StackProps
> = {
  glass: {
    bg: "bg.bodyAlpha",
    border: "1px solid",
    borderColor: "#9b9b9b1a",
    backdropFilter: "blur(16px) saturate(180%)",
    css: { WebkitBackdropFilter: "blur(16px) saturate(180%)" },
    shadow: "md",
  },
  frosted: {
    bg: "bg.bodyAlpha",
    backdropFilter: "blur(10px)",
    css: { WebkitBackdropFilter: "blur(10px)" },
    shadow: "md",
  },
  solid: {
    bg: "bg.body",
    shadow: "md",
  },
};

export const ONBOARDING_FOOTER_BOTTOM_PX = 16;
export const ONBOARDING_FOOTER_CARD_PAD_PX = 12;
export const ONBOARDING_FOOTER_BUTTON_HEIGHT_PX = 40;
export const ONBOARDING_FOOTER_ROW_GAP_PX = 8;
export const ONBOARDING_FOOTER_CLEARANCE_PX = 16;

// Desktop (1 button row) & mobile (2 stacked button rows) scroll clearance
export const DESKTOP_FOOTER_SCROLL_PB_PX =
  ONBOARDING_FOOTER_BOTTOM_PX +
  ONBOARDING_FOOTER_CARD_PAD_PX * 2 +
  ONBOARDING_FOOTER_BUTTON_HEIGHT_PX +
  ONBOARDING_FOOTER_CLEARANCE_PX;

export const MOBILE_FOOTER_SCROLL_PB_PX =
  ONBOARDING_FOOTER_BOTTOM_PX +
  ONBOARDING_FOOTER_CARD_PAD_PX * 2 +
  ONBOARDING_FOOTER_BUTTON_HEIGHT_PX * 2 +
  ONBOARDING_FOOTER_ROW_GAP_PX +
  ONBOARDING_FOOTER_CLEARANCE_PX;

export const ONBOARDING_STEPS = [
  {
    title: "Identitas & Kerja",
    shortDesc: "Wajib • Hari pertama",
    helper:
      "Isi data minimum hari pertama agar karyawan langsung terdaftar di direktori, absensi, dan kontrak.",
  },
  {
    title: "Payroll & BPJS",
    shortDesc: "Opsional • Pajak & bank",
    helper:
      "Seluruh data payroll, pajak (PPh 21 TER), dan BPJS dapat dilengkapi sebelum tutup buku payroll.",
  },
  {
    title: "Domisili & Darurat",
    shortDesc: "Opsional • Alamat & kontak",
    helper:
      "Lengkapi alamat domisili serta kontak darurat yang dapat dihubungi dalam keadaan mendesak.",
  },
  {
    title: "Pendidikan",
    shortDesc: "Opsional • Latar belakang",
    helper:
      "Riwayat pendidikan terakhir serta catatan tambahan penempatan atau sertifikasi.",
  },
] as const;

export const ONBOARDING_STEP_1_FIELDS: (keyof EmployeeOnboardingFormValues)[] =
  [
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

export const ONBOARDING_EMPLOYMENT_OPTIONS = [
  { value: "active", label: "PKWTT (Tetap)" },
  { value: "probation", label: "PKWT / Masa Percobaan" },
  { value: "on_leave", label: "Cuti Panjang" },
];

export const ONBOARDING_PTKP_OPTIONS = [
  { value: "TK/0", label: "TK/0 — Tidak Kawin" },
  { value: "TK/1", label: "TK/1" },
  { value: "K/0", label: "K/0 — Kawin" },
  { value: "K/1", label: "K/1" },
  { value: "K/2", label: "K/2" },
  { value: "K/3", label: "K/3" },
];

export const ONBOARDING_PAYROLL_SCHEDULE_OPTIONS = [
  { value: "monthly", label: "Bulanan (Tgl 25)" },
  { value: "biweekly", label: "Dua Mingguan" },
  { value: "weekly", label: "Mingguan" },
];

export const ONBOARDING_EDUCATION_OPTIONS = [
  { value: "SMA/SMK", label: "SMA / SMK" },
  { value: "D3", label: "Diploma (D3)" },
  { value: "S1", label: "Sarjana (S1 / D4)" },
  { value: "S2", label: "Magister (S2)" },
];

export const ONBOARDING_RELATION_OPTIONS = [
  { value: "Pasangan", label: "Suami / Istri" },
  { value: "Orang Tua", label: "Orang Tua" },
  { value: "Saudara Kandung", label: "Saudara Kandung" },
  { value: "Lainnya", label: "Lainnya" },
];

export const EMPLOYEE_ONBOARDING_SCHEMA = z
  .object({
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

export const EMPLOYEE_ONBOARDING_DEFAULT_VALUES: EmployeeOnboardingFormValues =
  {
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
