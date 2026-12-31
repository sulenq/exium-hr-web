// src/features/hr/types/master/master-positions.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterPosition = AuditFields & {
  id: string;
  code: string;
  name: string;
  level: string;
  grade: string;
  departmentId?: string | null;
  defaultPayrollStructureId?: string | null;
  isActive: boolean;
};

export type MasterPositionQueryParams = PaginatedParams & {
  isActive?: boolean;
  departmentId?: string;
};

export type CreateMasterPositionPayload = {
  code: string;
  name: string;
  level: string;
  grade: string;
  departmentId?: string | null;
  defaultPayrollStructureId?: string | null;
  isActive?: boolean;
};

export type UpdateMasterPositionPayload = Partial<CreateMasterPositionPayload>;

