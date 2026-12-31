// src/shared/types/audit-log.type.ts

import type { PaginatedParams } from "@/shared/types/common-response.type";

export type AuditLogLevel = "info" | "warning" | "critical";

export type AuditLogItem = {
  id: string;
  entityType: string;
  entityId: string;
  module: string;
  action: string;
  description: string;
  actorId: string;
  actorName: string;
  level: AuditLogLevel;
  note?: string | null;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  createdAt: string;
};

export type AuditLogQueryParams = PaginatedParams & {
  entityType?: string;
  entityId?: string;
  module?: string;
  action?: string;
  actorId?: string;
  level?: AuditLogLevel;
  startDate?: string;
  endDate?: string;
};

