// src/features/hr/hooks/use-hr-dashboard.query.ts

import { hrDashboardService } from "@/features/hr/services/hr-dashboard.service";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useQuery } from "@tanstack/react-query";

export function useHrDashboardSummaryQuery(date?: string) {
  return useQuery({
    queryKey: queryKeys.hr.dashboard.summary(date),
    queryFn: ({ signal }) => hrDashboardService.getSummary(date, signal),
  });
}

export function useHrExecutiveDashboardQuery(period?: string) {
  return useQuery({
    queryKey: queryKeys.hr.dashboard.executive(period),
    queryFn: ({ signal }) => hrDashboardService.getExecutive(period, signal),
  });
}

export function useHrOperationsDashboardQuery(date?: string) {
  return useQuery({
    queryKey: queryKeys.hr.dashboard.operations(date),
    queryFn: ({ signal }) => hrDashboardService.getOperations(date, signal),
  });
}
