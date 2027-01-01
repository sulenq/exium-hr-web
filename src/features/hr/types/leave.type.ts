// src/features/hr/types/leave.type.ts

import type { StatSummaryVisual } from "@/features/shared/types/stat-card.type";
import type {
  ApprovalStatus,
  ApprovalSummary,
} from "@/shared/types/approval.type";
import type {
  AuditFields,
  PaginatedParams,
  ReviewFields,
} from "@/shared/types/common-response.type";

export type LeaveSummaryStat = StatSummaryVisual & {
  label: string;
  value: string;
  helper: string;
};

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

export type LeaveQuotaRecord = AuditFields & {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  year: number;
  leaveTypeName: string;
  carriedOver: number;
  used: number;
  remaining: number;
  total: number;
  adjustmentNote?: string | null;
};

export type AdjustLeaveQuotaPayload = {
  total: number;
  carriedOver: number;
  used: number;
  note: string;
};

export type CreateLeaveRequestPayload = {
  employeeId: string;
  employeeName?: string;
  type: string;
  dateRange: string;
  days: number;
};
export type LeaveQueryParams = PaginatedParams & { status?: ApprovalStatus };
