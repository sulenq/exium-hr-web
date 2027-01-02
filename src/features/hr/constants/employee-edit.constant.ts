// src/features/hr/constants/employee-edit.constant.ts

import type {
  EmployeeEditFooterSurface,
  EmployeeEditFormValues,
} from "@/features/hr/types/employee-edit.type";
import type { EmployeeRecord } from "@/features/hr/types/employees.type";
import { t } from "@/shared/libs/i18n";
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

export const getEditSteps = () =>
  [
    { title: t["hr.employee_form.steps.identity.title"]() },
    { title: t["hr.employee_form.steps.payroll.title"]() },
    { title: t["hr.employee_form.steps.domicile.title"]() },
    { title: t["hr.employee_form.steps.education.title"]() },
  ] as const;

export const getEditEmploymentOptions = () => [
  {
    value: "active",
    label: t["hr.employee_form.options.status.active_edit"](),
  },
  {
    value: "probation",
    label: t["hr.employee_form.options.status.probation"](),
  },
  {
    value: "on_leave",
    label: t["hr.employee_form.options.status.on_leave"](),
  },
  {
    value: "inactive",
    label: t["hr.employee_form.options.status.inactive"](),
  },
];

export const getEditPtkpOptions = () => [
  { value: "TK/0", label: t["hr.employee_form.options.ptkp.tk0"]() },
  { value: "TK/1", label: t["hr.employee_form.options.ptkp.tk1"]() },
  { value: "K/0", label: t["hr.employee_form.options.ptkp.k0"]() },
  { value: "K/1", label: t["hr.employee_form.options.ptkp.k1"]() },
  { value: "K/2", label: t["hr.employee_form.options.ptkp.k2"]() },
  { value: "K/3", label: t["hr.employee_form.options.ptkp.k3"]() },
];

export const getEditPayrollScheduleOptions = () => [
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

export const getEditEducationOptions = () => [
  {
    value: "SMA/SMK",
    label: t["hr.employee_form.options.education.sma_smk"](),
  },
  { value: "D3", label: t["hr.employee_form.options.education.d3"]() },
  { value: "S1", label: t["hr.employee_form.options.education.s1"]() },
  { value: "S2", label: t["hr.employee_form.options.education.s2"]() },
];

export const getEditRelationOptions = () => [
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

export const createEmployeeEditSchema = () =>
  z.object({
    avatarUrl: z.string().trim(),
    nip: z.string().trim(),
    name: z
      .string()
      .trim()
      .min(1, t["hr.employee_form.validation.name_required"]()),
    email: z.string().trim(),
    phone: z.string().trim(),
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
    avatarUrl: employee.avatarUrl ?? "",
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
