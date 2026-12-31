// src/features/hr/services/hr-dashboard.service.ts

import { hrDashboardApi } from "@/features/hr/api/hr-dashboard.api";

export const hrDashboardService = {
  getSummary: (date?: string, signal?: AbortSignal) =>
    hrDashboardApi.getSummary(date, signal),
};

