// src/features/hr/types/master/master-non-shift-hours.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterNonShiftHour = AuditFields & {
  id: string;
  name: string;
  workHours: string;
  breakHours: string;
  lateToleranceMinutes: number;
  isActive: boolean;
};

export type MasterNonShiftHourQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterNonShiftHourPayload = {
  name: string;
  workHours: string;
  breakHours: string;
  lateToleranceMinutes?: number;
  isActive?: boolean;
};

export type UpdateMasterNonShiftHourPayload =
  Partial<CreateMasterNonShiftHourPayload>;

