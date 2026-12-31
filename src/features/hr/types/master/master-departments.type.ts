// src/features/hr/types/master/master-departments.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterDepartment = AuditFields & {
  id: string;
  code: string;
  name: string;
  parentDepartmentId?: string | null;
  headEmployeeId?: string | null;
  headEmployeeName?: string | null;
  employeeCount: number;
  isActive: boolean;
};

export type MasterDepartmentQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterDepartmentPayload = {
  code: string;
  name: string;
  parentDepartmentId?: string | null;
  headEmployeeId?: string | null;
  isActive?: boolean;
};

export type UpdateMasterDepartmentPayload =
  Partial<CreateMasterDepartmentPayload>;
