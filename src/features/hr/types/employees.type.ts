// src/features/hr/types/employees.type.ts

import type { HrEmployeeProfileData } from "@/features/hr/types/hr-employee-detail.type";
import type { DetailSectionField } from "@/features/shared/types/detail-section-card.type";
import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type EmployeeStatus = "active" | "on_leave" | "probation" | "inactive";

export type EmployeeRecord = AuditFields & {
  id: string;
  nip: string;
  nik?: string | null;
  name: string;
  avatarUrl?: string | null;
  role: string;
  department: string;
  branch: string;
  clientSiteId?: string | null;
  branchId?: string | null;
  departmentId?: string | null;
  positionId?: string | null;
  employmentStatusId?: string | null;
  lastEducationId?: string | null;
  lastEducationInstitution?: string | null;
  lastEducationMajor?: string | null;
  supervisorId?: string | null;
  ptkpId?: string | null;
  payrollStructureId?: string | null;
  overtimePolicyId?: string | null;
  payrollScheduleId?: string | null;
  email?: string | null;
  phone?: string | null;
  joinDate?: string | null;
  contractEndDate?: string | null;
  status: EmployeeStatus;
  statusLabel: string;
  colorPalette: string;
};

export type EmployeeQueryParams = PaginatedParams & {
  branchId?: string;
  clientSiteId?: string;
  departmentId?: string;
  positionId?: string;
  statusId?: string;
  status?: EmployeeStatus;
};

export type CreateEmployeePayload = {
  nip: string;
  nik?: string | null;
  name: string;
  avatarUrl?: string | null;
  role: string;
  department: string;
  branch: string;
  email?: string | null;
  phone?: string | null;
  branchId?: string | null;
  clientSiteId?: string | null;
  departmentId?: string | null;
  positionId?: string | null;
  employmentStatusId?: string | null;
  lastEducationId?: string | null;
  lastEducationInstitution?: string | null;
  lastEducationMajor?: string | null;
  supervisorId?: string | null;
  ptkpId?: string | null;
  joinDate?: string | null;
  contractEndDate?: string | null;
  status?: EmployeeStatus;
};

export type UpdateEmployeePayload = Partial<CreateEmployeePayload>;

export type BulkAssignEmployeePolicyPayload = {
  employeeIds: string[];
  payrollStructureId?: string | null;
  overtimePolicyId?: string | null;
  payrollScheduleId?: string | null;
  effectiveFrom: string;
};

export type EmployeeSectionKey =
  | "profile"
  | "employment"
  | "attendance"
  | "leave"
  | "overtime"
  | "payroll"
  | "documents"
  | "reimbursements"
  | "loans"
  | "performance"
  | "career"
  | "licenses"
  | "family"
  | "education"
  | "assets"
  | "activity";

export type EmployeeSectionMetric = {
  label: string;
  value: string;
  colorPalette?: string;
};

export type EmployeeSectionItem = {
  id: string;
  title: string;
  subtitle?: string;
  badgeLabel?: string;
  badgeColorPalette?: string;
  fields: DetailSectionField[];
};

export type EmployeeSectionSeed = {
  summary: EmployeeSectionMetric[];
  items: EmployeeSectionItem[];
};

export type EmployeeSectionResponse = {
  employeeId: string;
  section: string;
  summary: EmployeeSectionMetric[];
  items: EmployeeSectionItem[];
  profile?: HrEmployeeProfileData;
  updatedAt: string;
};

export type CreateEmployeeSectionItemPayload = {
  title: string;
  subtitle?: string;
  badgeLabel?: string;
  badgeColorPalette?: string;
  fields: DetailSectionField[];
};
