// src/features/hr/types/master/master-shifts.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterShift = AuditFields & {
  id: string;
  code: string;
  name: string;
  startTime: string;
  endTime: string;
  crossDay: boolean;
  breakMinutes: number;
  lateToleranceMinutes: number;
  earlyLeaveToleranceMinutes: number;
  colorPalette: string;
  isActive: boolean;
};

export type MasterShiftQueryParams = PaginatedParams & { isActive?: boolean };

export type CreateMasterShiftPayload = {
  code: string;
  name: string;
  startTime: string;
  endTime: string;
  crossDay?: boolean;
  breakMinutes: number;
  lateToleranceMinutes?: number;
  earlyLeaveToleranceMinutes?: number;
  colorPalette?: string;
  isActive?: boolean;
};

export type UpdateMasterShiftPayload = Partial<CreateMasterShiftPayload>;

