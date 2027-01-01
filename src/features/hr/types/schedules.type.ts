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
import type { ReactNode } from "react";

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

export type RosterShiftOption = {
  id: string;
  label: string;
  shortLabel: string;
  hours: string;
  colorPalette: string;
};

export type RosterEmployeeMatrixParams = PaginatedParams & {
  startDate: string;
  endDate: string;
  clientSiteId?: string;
  branchId?: string;
};

export type RosterEmployeeRow = {
  id: string;
  employeeId: string;
  nip: string;
  employeeName: string;
  role: string;
  department: string;
  branch: string;
  shifts: Record<string, string | null>;
};

export type RosterDateColumnDef = {
  date: string;
  weekdayLabel: string;
  dayMonthLabel: string;
  isWeekend: boolean;
};

export type RosterCellEditTarget = {
  employeeId: string;
  employeeName: string;
  date: string;
  dateLabel: string;
  shiftId: string | null;
};

export type RosterCellEditModalProps = {
  modalKey: string;
  children?: ReactNode;
  target: RosterCellEditTarget | null;
  shiftOptions: RosterShiftOption[];
  isSubmitting?: boolean;
  onConfirm: (payload: {
    employeeId: string;
    date: string;
    shiftId: string | null;
  }) => Promise<void> | void;
  onCloseComplete?: () => void;
};
