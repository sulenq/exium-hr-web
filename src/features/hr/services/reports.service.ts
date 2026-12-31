// src/features/hr/services/reports.service.ts

import { reportsApi } from "@/features/hr/api/reports.api";
import type { AttendanceReportQueryParams } from "@/features/hr/types/reports.type";

export const reportsService = {
  listAttendance: (
    params?: AttendanceReportQueryParams,
    signal?: AbortSignal,
  ) => reportsApi.listAttendance(params, signal),
};

