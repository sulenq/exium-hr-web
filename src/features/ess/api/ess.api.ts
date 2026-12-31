// src/features/ess/api/ess.api.ts

import type {
  EssAnnouncementItem,
  EssAttendanceLogItem,
  EssAttendanceQueryParams,
  EssClockPayload,
  EssHomeResponse,
  EssMandatoryDocumentItem,
  EssPatrolCheckInPayload,
  EssPatrolCheckpointItem,
  EssPatrolSyncResult,
  EssPayslipItem,
  EssPersonalDocumentItem,
  EssProfileField,
  EssScheduleItem,
  EssScheduleQueryParams,
  EssStatItem,
} from "@/features/ess/types/ess-api.type";
import type { AttendanceTodayState } from "@/features/ess/types/ess-attendance-card.type";
import { DUMMY_ESS_ANNOUNCEMENTS_ITEMS } from "@/shared/constants/dummy-data/ess/announcements.dummy";
import { DUMMY_ATTENDANCE_TODAY } from "@/shared/constants/dummy-data/ess/attendance-today.dummy";
import {
  DUMMY_ATTENDANCE_LOGS,
  DUMMY_ATTENDANCE_SUMMARY,
} from "@/shared/constants/dummy-data/ess/attendance.dummy";
import { DUMMY_MANDATORY_DOCUMENT_ITEMS } from "@/shared/constants/dummy-data/ess/documents.dummy";
import { DUMMY_ESS_HOME_STATS } from "@/shared/constants/dummy-data/ess/home-stats.dummy";
import { DUMMY_ESS_PATROL_ITEMS } from "@/shared/constants/dummy-data/ess/patrol.dummy";
import { DUMMY_PAYSLIP_ITEMS } from "@/shared/constants/dummy-data/ess/payslips.dummy";
import { DUMMY_PROFILE_FIELDS } from "@/shared/constants/dummy-data/ess/profile.dummy";
import {
  DUMMY_SCHEDULE_SUMMARY,
  DUMMY_WEEKLY_SCHEDULES,
} from "@/shared/constants/dummy-data/ess/schedules.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const ESS_HOME_ENDPOINT = "/api/v1/ess/home";
export const ESS_ATTENDANCE_TODAY_ENDPOINT = "/api/v1/ess/attendance/today";
export const ESS_ATTENDANCE_HISTORY_ENDPOINT = "/api/v1/ess/attendance/history";
export const ESS_ATTENDANCE_CLOCK_IN_ENDPOINT =
  "/api/v1/ess/attendance/clock-in";
export const ESS_ATTENDANCE_CLOCK_OUT_ENDPOINT =
  "/api/v1/ess/attendance/clock-out";
export const ESS_SCHEDULES_ENDPOINT = "/api/v1/ess/schedules";
export const ESS_PATROL_TODAY_ENDPOINT = "/api/v1/ess/patrol/today";
export const ESS_PATROL_CHECKINS_ENDPOINT = "/api/v1/ess/patrol/check-ins";
export const ESS_PATROL_SYNC_ENDPOINT = "/api/v1/ess/patrol/check-ins/sync";
export const ESS_DOCUMENTS_MANDATORY_ENDPOINT =
  "/api/v1/ess/documents/mandatory";
export const ESS_DOCUMENTS_PERSONAL_ENDPOINT = "/api/v1/ess/documents/personal";
export const ESS_PAYSLIPS_ENDPOINT = "/api/v1/ess/payslips";
export const ESS_ANNOUNCEMENTS_ENDPOINT = "/api/v1/ess/announcements";
export const ESS_PROFILE_ENDPOINT = "/api/v1/ess/profile";

let localToday: AttendanceTodayState = { ...DUMMY_ATTENDANCE_TODAY };
let localPatrolItems: EssPatrolCheckpointItem[] = DUMMY_ESS_PATROL_ITEMS.map(
  (item) => ({ ...item }),
);
let localMandatoryDocs: EssMandatoryDocumentItem[] =
  DUMMY_MANDATORY_DOCUMENT_ITEMS.map((item) => ({ ...item }));
const localPersonalDocs: EssPersonalDocumentItem[] = [
  {
    id: "pdoc-1",
    name: "cv-terbaru-2026.pdf",
    size: "340 KB",
    sizeBytes: 348160,
    uploadedAtLabel: "15 Des 2026",
  },
];

export const essApi = {
  getHome: async (signal?: AbortSignal): Promise<EssHomeResponse> => {
    if (isDummyDataEnabled()) {
      return {
        today: localToday,
        stats: DUMMY_ESS_HOME_STATS.map((s) => ({ ...s })),
        announcements:
          DUMMY_ESS_ANNOUNCEMENTS_ITEMS as unknown as EssAnnouncementItem[],
      };
    }
    const response = await apiClient.get<ApiResponse<EssHomeResponse>>(
      ESS_HOME_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },

  getAttendanceToday: async (
    signal?: AbortSignal,
  ): Promise<{ today: AttendanceTodayState; summary: EssStatItem[] }> => {
    if (isDummyDataEnabled()) {
      return {
        today: localToday,
        summary: DUMMY_ATTENDANCE_SUMMARY.map((s) => ({ ...s })),
      };
    }
    const response = await apiClient.get<
      ApiResponse<{ today: AttendanceTodayState; summary: EssStatItem[] }>
    >(ESS_ATTENDANCE_TODAY_ENDPOINT, { signal });
    return unwrapApiData(response);
  },

  listAttendanceHistory: async (
    params?: EssAttendanceQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EssAttendanceLogItem>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        DUMMY_ATTENDANCE_LOGS.map((i) => ({ ...i })),
        params,
        (item, q) =>
          item.dateLabel.toLowerCase().includes(q) ||
          item.shift.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<EssAttendanceLogItem>>
    >(ESS_ATTENDANCE_HISTORY_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  clockIn: async (
    payload: EssClockPayload,
    signal?: AbortSignal,
  ): Promise<AttendanceTodayState> => {
    if (isDummyDataEnabled()) {
      const time = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
      localToday = { ...localToday, status: "clocked_in", clockInTime: time };
      return localToday;
    }
    const response = await apiClient.post<ApiResponse<AttendanceTodayState>>(
      ESS_ATTENDANCE_CLOCK_IN_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  clockOut: async (
    payload: EssClockPayload,
    signal?: AbortSignal,
  ): Promise<AttendanceTodayState> => {
    if (isDummyDataEnabled()) {
      const time = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
      localToday = { ...localToday, status: "completed", clockOutTime: time };
      return localToday;
    }
    const response = await apiClient.post<ApiResponse<AttendanceTodayState>>(
      ESS_ATTENDANCE_CLOCK_OUT_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  getSchedules: async (
    params?: EssScheduleQueryParams,
    signal?: AbortSignal,
  ): Promise<{ summary: EssStatItem[]; items: EssScheduleItem[] }> => {
    if (isDummyDataEnabled()) {
      return {
        summary: DUMMY_SCHEDULE_SUMMARY.map((s) => ({ ...s })),
        items: DUMMY_WEEKLY_SCHEDULES.map((i) => ({ ...i })),
      };
    }
    const response = await apiClient.get<
      ApiResponse<{ summary: EssStatItem[]; items: EssScheduleItem[] }>
    >(ESS_SCHEDULES_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  getPatrolToday: async (
    signal?: AbortSignal,
  ): Promise<EssPatrolCheckpointItem[]> => {
    if (isDummyDataEnabled()) return localPatrolItems;
    const response = await apiClient.get<
      ApiResponse<EssPatrolCheckpointItem[]>
    >(ESS_PATROL_TODAY_ENDPOINT, { signal });
    return unwrapApiData(response);
  },

  submitPatrolCheckIn: async (
    payload: EssPatrolCheckInPayload,
    signal?: AbortSignal,
  ): Promise<EssPatrolSyncResult> => {
    if (isDummyDataEnabled()) {
      const nowTime = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
      localPatrolItems = localPatrolItems.map((cp) =>
        cp.id === payload.checkpointId
          ? { ...cp, time: nowTime, sync: "Tersinkron", colorPalette: "green" }
          : cp,
      );
      return { clientEventId: payload.clientEventId, status: "synced" };
    }
    const response = await apiClient.post<ApiResponse<EssPatrolSyncResult>>(
      ESS_PATROL_CHECKINS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  syncPatrolQueue: async (
    events: EssPatrolCheckInPayload[],
    signal?: AbortSignal,
  ): Promise<EssPatrolSyncResult[]> => {
    if (isDummyDataEnabled()) {
      return events.map((ev) => ({
        clientEventId: ev.clientEventId,
        status: "synced",
      }));
    }
    const response = await apiClient.post<ApiResponse<EssPatrolSyncResult[]>>(
      ESS_PATROL_SYNC_ENDPOINT,
      { events },
      { signal },
    );
    return unwrapApiData(response);
  },

  listMandatoryDocuments: async (
    signal?: AbortSignal,
  ): Promise<EssMandatoryDocumentItem[]> => {
    if (isDummyDataEnabled()) return localMandatoryDocs;
    const response = await apiClient.get<
      ApiResponse<EssMandatoryDocumentItem[]>
    >(ESS_DOCUMENTS_MANDATORY_ENDPOINT, { signal });
    return unwrapApiData(response);
  },

  submitMandatoryDocument: async (
    slotId: string,
    payload: { fileId: string; fileName: string; documentNumber?: string },
    signal?: AbortSignal,
  ): Promise<EssMandatoryDocumentItem> => {
    if (isDummyDataEnabled()) {
      let updated: EssMandatoryDocumentItem | undefined;
      localMandatoryDocs = localMandatoryDocs.map((doc) => {
        if (doc.id !== slotId) return doc;
        updated = {
          ...doc,
          fileName: payload.fileName,
          status: "Perlu Verifikasi",
          colorPalette: "orange",
          updatedAtLabel: "Baru saja",
          reviewNote: "Menunggu verifikasi HR (versi aktif tetap dipakai)",
        };
        return updated;
      });
      if (!updated) throw new Error("Slot dokumen tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<
      ApiResponse<EssMandatoryDocumentItem>
    >(
      `${ESS_DOCUMENTS_MANDATORY_ENDPOINT}/${encodeURIComponent(slotId)}`,
      payload,
      {
        signal,
      },
    );
    return unwrapApiData(response);
  },

  listPersonalDocuments: async (
    signal?: AbortSignal,
  ): Promise<{
    items: EssPersonalDocumentItem[];
    usedBytes: number;
    quotaBytes: number;
  }> => {
    if (isDummyDataEnabled()) {
      return {
        items: localPersonalDocs,
        usedBytes: localPersonalDocs.reduce((acc, d) => acc + d.sizeBytes, 0),
        quotaBytes: 50 * 1024 * 1024,
      };
    }
    const response = await apiClient.get<
      ApiResponse<{
        items: EssPersonalDocumentItem[];
        usedBytes: number;
        quotaBytes: number;
      }>
    >(ESS_DOCUMENTS_PERSONAL_ENDPOINT, { signal });
    return unwrapApiData(response);
  },

  listPayslips: async (
    year?: number,
    signal?: AbortSignal,
  ): Promise<EssPayslipItem[]> => {
    if (isDummyDataEnabled()) {
      return DUMMY_PAYSLIP_ITEMS.map((i) => ({ ...i }));
    }
    const response = await apiClient.get<ApiResponse<EssPayslipItem[]>>(
      ESS_PAYSLIPS_ENDPOINT,
      { params: year ? { year } : undefined, signal },
    );
    return unwrapApiData(response);
  },

  listAnnouncements: async (
    signal?: AbortSignal,
  ): Promise<EssAnnouncementItem[]> => {
    if (isDummyDataEnabled()) {
      return DUMMY_ESS_ANNOUNCEMENTS_ITEMS as unknown as EssAnnouncementItem[];
    }
    const response = await apiClient.get<ApiResponse<EssAnnouncementItem[]>>(
      ESS_ANNOUNCEMENTS_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },

  getProfile: async (signal?: AbortSignal): Promise<EssProfileField[]> => {
    if (isDummyDataEnabled()) {
      return DUMMY_PROFILE_FIELDS.map((f) => ({ ...f }));
    }
    const response = await apiClient.get<ApiResponse<EssProfileField[]>>(
      ESS_PROFILE_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },
};
