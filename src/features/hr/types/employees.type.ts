// src/features/hr/types/employees.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type EmployeeStatus = "active" | "on_leave" | "probation" | "inactive";

export type EmployeeRecord = AuditFields & {
  id: string;
  nip: string;
  name: string;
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
  name: string;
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

export type EmployeeSectionResponse = {
  employeeId: string;
  section: string;
  items: Record<string, unknown>[];
  updatedAt: string;
};

