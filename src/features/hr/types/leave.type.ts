// src/features/hr/types/leave.type.ts

import type {
  ApprovalStatus,
  ApprovalSummary,
} from "@/shared/types/approval.type";
import type {
  AuditFields,
  PaginatedParams,
  ReviewFields,
} from "@/shared/types/common-response.type";

export type LeaveSummaryStat = { label: string; value: string; helper: string };

export type LeaveRequestRecord = AuditFields &
  ReviewFields & {
    id: string;
    employeeId: string;
    employeeName: string;
    type: string;
    dateRange: string;
    days: number;
    status: ApprovalStatus;
    approvalSummary: ApprovalSummary;
  };

export type LeaveQuotaRecord = {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  used: number;
  remaining: number;
  total: number;
};

export type CreateLeaveRequestPayload = {
  employeeId: string;
  employeeName?: string;
  type: string;
  dateRange: string;
  days: number;
};
export type LeaveQueryParams = PaginatedParams & { status?: ApprovalStatus };

