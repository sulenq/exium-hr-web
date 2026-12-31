// src/features/hr/api/data-transfer.api.ts

import type {
  DataTransferEntityDef,
  DataTransferImportPreview,
  DataTransferJobRecord,
  DataTransferQueryParams,
} from "@/features/hr/types/data-transfer.type";
import { DUMMY_DATA_TRANSFER_LOGS } from "@/shared/constants/dummy-data/hr/operations/data-transfer.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const DATA_TRANSFER_ENTITIES_ENDPOINT =
  "/api/v1/hr/data-transfer/entities";
export const DATA_TRANSFER_JOBS_ENDPOINT = "/api/v1/hr/data-transfer/jobs";
export const DATA_TRANSFER_TEMPLATES_ENDPOINT =
  "/api/v1/hr/data-transfer/templates";
export const DATA_TRANSFER_IMPORT_PREVIEW_ENDPOINT =
  "/api/v1/hr/data-transfer/imports/preview";
export const DATA_TRANSFER_EXPORTS_ENDPOINT =
  "/api/v1/hr/data-transfer/exports";

const DUMMY_ENTITIES: DataTransferEntityDef[] = [
  {
    key: "employees",
    label: "Direktori Karyawan",
    columns: ["nip", "name", "role", "department", "branch"],
  },
  {
    key: "client_sites",
    label: "Klien & Kontrak Site",
    columns: ["siteCode", "clientName", "siteName", "city", "umkAmount"],
  },
  {
    key: "attendance_logs",
    label: "Laporan Kehadiran",
    columns: ["nip", "date", "clockIn", "clockOut"],
  },
  {
    key: "leave_quotas",
    label: "Kuota Cuti",
    columns: ["nip", "year", "leaveTypeCode", "quotaDays"],
  },
];

let localJobs: DataTransferJobRecord[] = DUMMY_DATA_TRANSFER_LOGS.map(
  (item) => ({
    ...item,
    direction: item.direction === "Impor" ? "Impor" : "Ekspor",
  }),
);

export const dataTransferApi = {
  getEntities: async (
    signal?: AbortSignal,
  ): Promise<DataTransferEntityDef[]> => {
    if (isDummyDataEnabled()) return DUMMY_ENTITIES;
    const response = await apiClient.get<ApiResponse<DataTransferEntityDef[]>>(
      DATA_TRANSFER_ENTITIES_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },

  listJobs: async (
    params?: DataTransferQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<DataTransferJobRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localJobs.filter(
        (item) => !params?.direction || item.direction === params.direction,
      );
      return buildDummyPaginatedResponse(
        filtered,
        params,
        (item, q) =>
          item.entity.toLowerCase().includes(q) ||
          item.fileName.toLowerCase().includes(q) ||
          item.actor.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<DataTransferJobRecord>>
    >(DATA_TRANSFER_JOBS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  previewImport: async (
    entity: string,
    file: File,
    signal?: AbortSignal,
  ): Promise<DataTransferImportPreview> => {
    if (isDummyDataEnabled()) {
      return {
        previewId: generateTempId("prev"),
        entity,
        validCount: 10,
        errorRows: [],
      };
    }
    const formData = new FormData();
    formData.append("entity", entity);
    formData.append("file", file);
    const response = await apiClient.post<
      ApiResponse<DataTransferImportPreview>
    >(DATA_TRANSFER_IMPORT_PREVIEW_ENDPOINT, formData, { signal });
    return unwrapApiData(response);
  },

  createExport: async (
    payload: { entity: string; format: "csv" | "xlsx" },
    signal?: AbortSignal,
  ): Promise<DataTransferJobRecord> => {
    if (isDummyDataEnabled()) {
      const created: DataTransferJobRecord = {
        id: generateTempId("dt"),
        timestamp: "Baru saja",
        direction: "Ekspor",
        directionPalette: "purple",
        entity: payload.entity,
        fileName: `${payload.entity}-export.${payload.format}`,
        rowsSummary: "Siap diunduh",
        actor: "Demo Admin",
        status: "Selesai",
        colorPalette: "green",
      };
      localJobs = [created, ...localJobs];
      return created;
    }
    const response = await apiClient.post<ApiResponse<DataTransferJobRecord>>(
      DATA_TRANSFER_EXPORTS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },
};
