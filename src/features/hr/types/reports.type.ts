// src/features/hr/types/reports.type.ts

import type { PaginatedParams } from "@/shared/types/common-response.type";

export type AttendanceReportRecord = {
  id: string;
  period: string;
  employees: number;
  attendanceRate: number;
  attendanceRateLabel: string;
};

export type AttendanceReportQueryParams = PaginatedParams & {
  period?: string;
  branchId?: string;
  clientSiteId?: string;
};

