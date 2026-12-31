// src/features/hr/types/overtime.type.ts

import type {
  ApprovalStatus,
  ApprovalSummary,
} from "@/shared/types/approval.type";
import type {
  AuditFields,
  PaginatedParams,
  ReviewFields,
} from "@/shared/types/common-response.type";

export type OvertimeRecord = AuditFields &
  ReviewFields & {
    id: string;
    employeeId: string;
    employeeName: string;
    date: string;
    timeRange: string;
    hours: number;
    reason?: string | null;
    status: ApprovalStatus;
    approvalSummary: ApprovalSummary;
  };

export type OvertimeQueryParams = PaginatedParams & {
  status?: ApprovalStatus;
};

export type CreateOvertimePayload = {
  employeeId: string;
  employeeName?: string;
  date: string;
  timeRange: string;
  hours: number;
  reason?: string | null;
};

