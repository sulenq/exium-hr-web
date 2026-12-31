// src/features/hr/api/reports.api.ts

import type {
  AttendanceReportQueryParams,
  AttendanceReportRecord,
} from "@/features/hr/types/reports.type";
import { DUMMY_HR_REPORTS_ATTENDANCE_ITEMS } from "@/shared/constants/dummy-data/hr/reports/attendance.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const REPORTS_ATTENDANCE_ENDPOINT = "/api/v1/hr/reports/attendance";

const INITIAL_ATTENDANCE_REPORTS: AttendanceReportRecord[] =
  DUMMY_HR_REPORTS_ATTENDANCE_ITEMS.map((item) => ({ ...item }));

export const reportsApi = {
  listAttendance: async (
    params?: AttendanceReportQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<AttendanceReportRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        INITIAL_ATTENDANCE_REPORTS,
        params,
        (item, q) => item.period.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<AttendanceReportRecord>>
    >(REPORTS_ATTENDANCE_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },
};

