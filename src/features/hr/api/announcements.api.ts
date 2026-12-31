// src/features/hr/api/announcements.api.ts

import type {
  CreateHrAnnouncementPayload,
  HrAnnouncementQueryParams,
  HrAnnouncementRecord,
} from "@/features/hr/types/announcements.type";
import { DUMMY_HR_ANNOUNCEMENTS_ITEMS } from "@/shared/constants/dummy-data/hr/announcements.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  createClientAuditStamp,
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const HR_ANNOUNCEMENTS_ENDPOINT = "/api/v1/hr/announcements";

let localAnnouncements: HrAnnouncementRecord[] =
  DUMMY_HR_ANNOUNCEMENTS_ITEMS.map((item) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    title: item.title,
    audience: item.audience,
    sentAt: item.sentAt,
    status: item.status === "Terkirim" ? "published" : "draft",
    statusLabel: item.status,
    colorPalette: item.colorPalette,
  }));

export const hrAnnouncementsApi = {
  list: async (
    params?: HrAnnouncementQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<HrAnnouncementRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localAnnouncements,
        params,
        (item, q) =>
          item.title.toLowerCase().includes(q) ||
          item.audience.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<HrAnnouncementRecord>>
    >(HR_ANNOUNCEMENTS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  create: async (
    payload: CreateHrAnnouncementPayload,
    signal?: AbortSignal,
  ): Promise<HrAnnouncementRecord> => {
    if (isDummyDataEnabled()) {
      const published = Boolean(payload.publishNow);
      const created: HrAnnouncementRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("bc"),
        title: payload.title,
        audience: payload.audience,
        bodyHtml: payload.bodyHtml ?? null,
        sentAt: published ? "Baru saja" : "Draf",
        status: published ? "published" : "draft",
        statusLabel: published ? "Terkirim" : "Draf",
        colorPalette: published ? "green" : "orange",
      };
      localAnnouncements = [created, ...localAnnouncements];
      return created;
    }
    const response = await apiClient.post<ApiResponse<HrAnnouncementRecord>>(
      HR_ANNOUNCEMENTS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  publish: async (
    id: string,
    signal?: AbortSignal,
  ): Promise<HrAnnouncementRecord> => {
    if (isDummyDataEnabled()) {
      let updated: HrAnnouncementRecord | undefined;
      localAnnouncements = localAnnouncements.map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          status: "published",
          statusLabel: "Terkirim",
          sentAt: "Baru saja",
          colorPalette: "green",
          updatedAt: new Date().toISOString(),
        };
        return updated;
      });
      if (!updated) throw new Error("Pengumuman tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<ApiResponse<HrAnnouncementRecord>>(
      `${HR_ANNOUNCEMENTS_ENDPOINT}/${encodeURIComponent(id)}/publish`,
      {},
      { signal },
    );
    return unwrapApiData(response);
  },
};

