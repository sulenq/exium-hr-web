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

