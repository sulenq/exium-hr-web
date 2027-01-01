// src/features/hr/services/hr-dashboard.service.ts

import { hrDashboardApi } from "@/features/hr/api/hr-dashboard.api";

export const hrDashboardService = {
  getSummary: (date?: string, signal?: AbortSignal) =>
    hrDashboardApi.getSummary(date, signal),

  getExecutive: (period?: string, signal?: AbortSignal) =>
    hrDashboardApi.getExecutive(period, signal),

  getOperations: (date?: string, signal?: AbortSignal) =>
    hrDashboardApi.getOperations(date, signal),
};
