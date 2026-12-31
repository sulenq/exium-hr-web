// src/features/hr/hooks/use-reports.query.ts

import { reportsService } from "@/features/hr/services/reports.service";
import type { AttendanceReportQueryParams } from "@/features/hr/types/reports.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useQuery } from "@tanstack/react-query";

export function useAttendanceReportsQuery(
  params?: AttendanceReportQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.reports.attendance(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => reportsService.listAttendance(params, signal),
  });
}

