// src/features/hr/types/attendance.type.ts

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

export type AttendanceSummaryStat = StatSummaryVisual & {
  label: string;
  value: string;
  helper: string;
};

export type AttendanceRecord = {
  id: string;
  employeeId: string;
  employeeName: string;
  shiftName: string;
  clockIn: string;
  clockOut: string;
  branchName: string;
  status: string;
  colorPalette: string;
};

export type AttendanceLogRecord = {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  clockIn: string;
  clockOut: string;
  duration: string;
  source: "ess_gps" | "device" | "manual";
  status: string;
  colorPalette: string;
};

export type AttendanceCorrectionRecord = AuditFields &
  ReviewFields & {
    id: string;
    employeeId: string;
    employeeName: string;
    date: string;
    type: string;
    detail: string;
    status: ApprovalStatus;
    approvalSummary: ApprovalSummary;
  };

export type PatrolSessionRecord = {
  id: string;
  guardId: string;
  guardName: string;
  siteName: string;
  routeLabel: string;
  progress: string;
  syncStatus: string;
  colorPalette: string;
  checkpoints: {
    order: number;
    name: string;
    scannedAt: string | null;
    synced: boolean;
  }[];
};

export type AttendanceQueryParams = PaginatedParams & {
  date?: string;
  branchId?: string;
  clientSiteId?: string;
  departmentId?: string;
};

export type AttendanceLogQueryParams = PaginatedParams & {
  employeeId?: string;
  startDate?: string;
  endDate?: string;
  source?: "ess_gps" | "device" | "manual";
};

export type ManualAttendancePayload = {
  employeeId: string;
  employeeName?: string;
  date: string;
  clockIn: string;
  clockOut: string;
  reason: string;
};

export type CreateAttendanceCorrectionPayload = {
  employeeId: string;
  employeeName?: string;
  date: string;
  type: string;
  detail: string;
};

export type PatrolQueryParams = PaginatedParams & {
  date?: string;
  clientSiteId?: string;
  employeeId?: string;
  status?: "completed" | "in_progress" | "missed";
};
