// src/features/hr/api/audit-logs.api.ts

import { DUMMY_HR_AUDIT_LOGS_ITEMS } from "@/shared/constants/dummy-data/hr/audit-logs.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  AuditLogItem,
  AuditLogQueryParams,
} from "@/shared/types/audit-log.type";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const AUDIT_LOGS_ENDPOINT = "/api/v1/hr/audit-logs";

const INITIAL_LOGS: AuditLogItem[] = DUMMY_HR_AUDIT_LOGS_ITEMS.map((item) => ({
  id: item.id,
  entityType: item.module.toLowerCase(),
  entityId: item.id,
  module: item.module,
  action: item.action,
  description: item.action,
  actorId: "actor-1",
  actorName: item.actor,
  level:
    item.severity === "Sensitif"
      ? "critical"
      : item.severity === "Peringatan"
        ? "warning"
        : "info",
  createdAt: item.timestamp,
}));

export const auditLogsApi = {
  list: async (
    params?: AuditLogQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<AuditLogItem>> => {
    if (isDummyDataEnabled()) {
      const filtered = INITIAL_LOGS.filter((item) => {
        if (params?.level && item.level !== params.level) return false;
        if (params?.module && item.module !== params.module) return false;
        return true;
      });
      return buildDummyPaginatedResponse(
        filtered,
        params,
        (item, q) =>
          item.actorName.toLowerCase().includes(q) ||
          item.module.toLowerCase().includes(q) ||
          item.action.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<AuditLogItem>>
    >(AUDIT_LOGS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },
};

