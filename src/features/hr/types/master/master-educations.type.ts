// src/features/hr/types/master/master-educations.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterEducation = AuditFields & {
  id: string;
  code: string;
  name: string;
  rankOrder: number;
  description: string;
  isActive: boolean;
};

export type MasterEducationQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterEducationPayload = {
  code: string;
  name: string;
  rankOrder: number;
  description?: string;
  isActive?: boolean;
};

export type UpdateMasterEducationPayload =
  Partial<CreateMasterEducationPayload>;
