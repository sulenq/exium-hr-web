// src/features/hr/api/hr-dashboard.api.ts

import type {
  HrDashboardSummary,
  HrExecutiveDashboardData,
  HrOperationsDashboardData,
} from "@/features/hr/types/hr-dashboard.type";
import {
  DUMMY_HR_DASHBOARD_SUMMARY,
  DUMMY_HR_EXECUTIVE_DASHBOARD,
  DUMMY_HR_OPERATIONS_DASHBOARD,
} from "@/shared/constants/dummy-data/hr/dashboard/hr-dashboard.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type { ApiResponse } from "@/shared/types/common-response.type";
import { unwrapApiData } from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const HR_DASHBOARD_SUMMARY_ENDPOINT = "/api/v1/hr/dashboard/summary";
export const HR_DASHBOARD_EXECUTIVE_ENDPOINT = "/api/v1/hr/dashboard/executive";
export const HR_DASHBOARD_OPERATIONS_ENDPOINT =
  "/api/v1/hr/dashboard/operations";

export const hrDashboardApi = {
  getSummary: async (
    date?: string,
    signal?: AbortSignal,
  ): Promise<HrDashboardSummary> => {
    if (isDummyDataEnabled()) {
      return DUMMY_HR_DASHBOARD_SUMMARY;
    }
    const response = await apiClient.get<ApiResponse<HrDashboardSummary>>(
      HR_DASHBOARD_SUMMARY_ENDPOINT,
      { params: date ? { date } : undefined, signal },
    );
    return unwrapApiData(response);
  },

  getExecutive: async (
    period?: string,
    signal?: AbortSignal,
  ): Promise<HrExecutiveDashboardData> => {
    if (isDummyDataEnabled()) {
      return DUMMY_HR_EXECUTIVE_DASHBOARD;
    }
    const response = await apiClient.get<ApiResponse<HrExecutiveDashboardData>>(
      HR_DASHBOARD_EXECUTIVE_ENDPOINT,
      { params: period ? { period } : undefined, signal },
    );
    return unwrapApiData(response);
  },

  getOperations: async (
    date?: string,
    signal?: AbortSignal,
  ): Promise<HrOperationsDashboardData> => {
    if (isDummyDataEnabled()) {
      return DUMMY_HR_OPERATIONS_DASHBOARD;
    }
    const response = await apiClient.get<
      ApiResponse<HrOperationsDashboardData>
    >(HR_DASHBOARD_OPERATIONS_ENDPOINT, {
      params: date ? { date } : undefined,
      signal,
    });
    return unwrapApiData(response);
  },
};
