// src/features/hr/api/hr-dashboard.api.ts

import type { HrDashboardSummary } from "@/features/hr/types/hr-dashboard.type";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type { ApiResponse } from "@/shared/types/common-response.type";
import { unwrapApiData } from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const HR_DASHBOARD_SUMMARY_ENDPOINT = "/api/v1/hr/dashboard/summary";

export const hrDashboardApi = {
  getSummary: async (
    date?: string,
    signal?: AbortSignal,
  ): Promise<HrDashboardSummary> => {
    if (isDummyDataEnabled()) {
      return {
        activeEmployees: 128,
        presentToday: 118,
        lateToday: 6,
        pendingApprovals: 9,
        expiringContracts: 3,
        patrolCompletedToday: 1,
        patrolTotalToday: 2,
        activePayrollPeriod: "Januari 2027",
        activePayrollStatus: "Draf",
      };
    }
    const response = await apiClient.get<ApiResponse<HrDashboardSummary>>(
      HR_DASHBOARD_SUMMARY_ENDPOINT,
      { params: date ? { date } : undefined, signal },
    );
    return unwrapApiData(response);
  },
};

