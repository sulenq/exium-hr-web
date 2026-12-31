// src/features/hr/types/master/master-leave-types.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterLeaveType = AuditFields & {
  id: string;
  code: string;
  name: string;
  ruleDescription: string;
  defaultQuotaDays: number;
  isPaid: boolean;
  deductsAnnualQuota: boolean;
  requiresAttachment: boolean;
  maxCarryForwardDays: number;
  minNoticeDays: number;
  isActive: boolean;
};

export type MasterLeaveTypeQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterLeaveTypePayload = {
  code: string;
  name: string;
  ruleDescription?: string;
  defaultQuotaDays: number;
  isPaid: boolean;
  deductsAnnualQuota?: boolean;
  requiresAttachment?: boolean;
  maxCarryForwardDays?: number;
  minNoticeDays?: number;
  isActive?: boolean;
};

export type UpdateMasterLeaveTypePayload =
  Partial<CreateMasterLeaveTypePayload>;

