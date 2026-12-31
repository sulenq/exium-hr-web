// src/features/hr/services/audit-logs.service.ts

import { auditLogsApi } from "@/features/hr/api/audit-logs.api";
import type { AuditLogQueryParams } from "@/shared/types/audit-log.type";

export const auditLogsService = {
  list: (params?: AuditLogQueryParams, signal?: AbortSignal) =>
    auditLogsApi.list(params, signal),
};

