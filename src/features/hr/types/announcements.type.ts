// src/features/hr/types/announcements.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type HrAnnouncementRecord = AuditFields & {
  id: string;
  title: string;
  audience: string;
  bodyHtml?: string | null;
  sentAt: string;
  status: "draft" | "published";
  statusLabel: string;
  colorPalette: string;
};

export type CreateHrAnnouncementPayload = {
  title: string;
  audience: string;
  bodyHtml?: string | null;
  publishNow?: boolean;
};

export type HrAnnouncementQueryParams = PaginatedParams & {
  status?: "draft" | "published";
};

