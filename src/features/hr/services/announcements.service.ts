// src/features/hr/services/announcements.service.ts

import { hrAnnouncementsApi } from "@/features/hr/api/announcements.api";
import type {
  CreateHrAnnouncementPayload,
  HrAnnouncementQueryParams,
} from "@/features/hr/types/announcements.type";

export const hrAnnouncementsService = {
  list: (params?: HrAnnouncementQueryParams, signal?: AbortSignal) =>
    hrAnnouncementsApi.list(params, signal),
  create: (payload: CreateHrAnnouncementPayload, signal?: AbortSignal) =>
    hrAnnouncementsApi.create(payload, signal),
  publish: (id: string, signal?: AbortSignal) =>
    hrAnnouncementsApi.publish(id, signal),
};

