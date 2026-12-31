// src/features/hr/hooks/use-audit-logs.query.ts

import { auditLogsService } from "@/features/hr/services/audit-logs.service";
import type { AuditLogQueryParams } from "@/shared/types/audit-log.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useQuery } from "@tanstack/react-query";

export function useAuditLogsQuery(params?: AuditLogQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.auditLogs.list(params as Record<string, unknown>),
    queryFn: ({ signal }) => auditLogsService.list(params, signal),
  });
}

