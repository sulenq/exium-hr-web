// src/features/hr/types/master/master-employment-statuses.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterEmploymentStatus = AuditFields & {
  id: string;
  code: string;
  name: string;
  description: string;
  isContractBased: boolean;
  requiresEndDate: boolean;
  employeeCount: number;
  isActive: boolean;
};

export type MasterEmploymentStatusQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterEmploymentStatusPayload = {
  code: string;
  name: string;
  description?: string;
  isContractBased?: boolean;
  requiresEndDate?: boolean;
  isActive?: boolean;
};

export type UpdateMasterEmploymentStatusPayload =
  Partial<CreateMasterEmploymentStatusPayload>;

