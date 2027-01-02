// src/features/hr/constants/employee-create.constant.ts

import type {
  EmployeeCreateFooterSurface,
  EmployeeCreateFormValues,
} from "@/features/hr/types/employee-create.type";
import { t } from "@/shared/libs/i18n";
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

export const getCreateSteps = () =>
  [
    {
      title: t["hr.employee_form.steps.identity.title"](),
      shortDesc: t["hr.employee_form.steps.identity.create_desc"](),
    },
    {
      title: t["hr.employee_form.steps.payroll.title"](),
      shortDesc: t["hr.employee_form.steps.payroll.create_desc"](),
    },
    {
      title: t["hr.employee_form.steps.domicile.title"](),
      shortDesc: t["hr.employee_form.steps.domicile.create_desc"](),
    },
    {
      title: t["hr.employee_form.steps.education.title"](),
      shortDesc: t["hr.employee_form.steps.education.create_desc"](),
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

export const getCreateEmploymentOptions = () => [
  {
    value: "active",
    label: t["hr.employee_form.options.status.active_create"](),
  },
  {
    value: "probation",
    label: t["hr.employee_form.options.status.probation"](),
  },
];

export const getCreatePtkpOptions = () => [
  { value: "TK/0", label: t["hr.employee_form.options.ptkp.tk0"]() },
  { value: "TK/1", label: t["hr.employee_form.options.ptkp.tk1"]() },
  { value: "K/0", label: t["hr.employee_form.options.ptkp.k0"]() },
  { value: "K/1", label: t["hr.employee_form.options.ptkp.k1"]() },
  { value: "K/2", label: t["hr.employee_form.options.ptkp.k2"]() },
  { value: "K/3", label: t["hr.employee_form.options.ptkp.k3"]() },
];

export const getCreatePayrollScheduleOptions = () => [
  {
    value: "monthly",
    label: t["hr.employee_form.options.payroll_schedule.monthly"](),
  },
  {
    value: "biweekly",
    label: t["hr.employee_form.options.payroll_schedule.biweekly"](),
  },
  {
    value: "weekly",
    label: t["hr.employee_form.options.payroll_schedule.weekly"](),
  },
];

export const getCreateEducationOptions = () => [
  {
    value: "SMA/SMK",
    label: t["hr.employee_form.options.education.sma_smk"](),
  },
  { value: "D3", label: t["hr.employee_form.options.education.d3"]() },
  { value: "S1", label: t["hr.employee_form.options.education.s1"]() },
  { value: "S2", label: t["hr.employee_form.options.education.s2"]() },
];

export const getCreateRelationOptions = () => [
  {
    value: "Pasangan",
    label: t["hr.employee_form.options.relation.spouse"](),
  },
  {
    value: "Orang Tua",
    label: t["hr.employee_form.options.relation.parent"](),
  },
  {
    value: "Saudara Kandung",
    label: t["hr.employee_form.options.relation.sibling"](),
  },
  { value: "Lainnya", label: t["hr.employee_form.options.relation.other"]() },
];

export const createEmployeeCreateSchema = () =>
  z
    .object({
      avatarUrl: z.string().trim(),
      nip: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.nip_required"]()),
      name: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.name_ktp_required"]()),
      nik: z
        .string()
        .trim()
        .regex(/^\d{16}$/, t["hr.employee_form.validation.nik_invalid"]()),
      email: z
        .string()
        .trim()
        .email(t["hr.employee_form.validation.email_invalid"]())
        .or(z.literal("")),
      phone: z
        .string()
        .trim()
        .min(8, t["hr.employee_form.validation.phone_required"]()),
      employmentStatus: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.status_required"]()),
      role: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.role_required"]()),
      department: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.department_required"]()),
      branch: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.branch_required"]()),
      joinDate: z
        .string()
        .trim()
        .min(1, t["hr.employee_form.validation.join_date_required"]()),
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
        data.employmentStatus !== "probation" ||
        data.contractEndDate.length > 0,
      {
        message: t["hr.employee_form.validation.contract_end_date_required"](),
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
