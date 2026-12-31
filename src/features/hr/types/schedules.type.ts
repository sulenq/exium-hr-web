// src/features/hr/types/schedules.type.ts

import type {
  ApprovalStatus,
  ApprovalSummary,
} from "@/shared/types/approval.type";
import type {
  AuditFields,
  PaginatedParams,
  ReviewFields,
} from "@/shared/types/common-response.type";

export type ScheduleItem = {
  id: string;
  name: string;
  hours: string;
  days: string;
  employees: number;
  status: string;
  colorPalette: string;
};

export type RosterDaySummary = {
  id: string;
  date: string;
  dateLabel: string;
  morning: number;
  afternoon: number;
  off: number;
  status: string;
  colorPalette: string;
};

export type ShiftSwapRecord = AuditFields &
  ReviewFields & {
    id: string;
    requesterId: string;
    requesterName: string;
    partnerId: string;
    partnerName: string;
    date: string;
    detail: string;
    status: ApprovalStatus;
    approvalSummary: ApprovalSummary;
  };

export type RosterQueryParams = PaginatedParams & {
  month?: string;
  clientSiteId?: string;
  branchId?: string;
};

export type CreateSchedulePayload = {
  name: string;
  hours: string;
  days: string;
};

export type CreateShiftSwapPayload = {
  requesterId: string;
  requesterName?: string;
  partnerId: string;
  partnerName?: string;
  date: string;
  detail: string;
};

export type RosterCellsUpsertPayload = {
  entries: { employeeId: string; date: string; shiftId: string | null }[];
};

