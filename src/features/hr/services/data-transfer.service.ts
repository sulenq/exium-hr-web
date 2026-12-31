// src/features/hr/services/data-transfer.service.ts

import { dataTransferApi } from "@/features/hr/api/data-transfer.api";
import type { DataTransferQueryParams } from "@/features/hr/types/data-transfer.type";

export const dataTransferService = {
  getEntities: (signal?: AbortSignal) => dataTransferApi.getEntities(signal),
  listJobs: (params?: DataTransferQueryParams, signal?: AbortSignal) =>
    dataTransferApi.listJobs(params, signal),
  previewImport: (entity: string, file: File, signal?: AbortSignal) =>
    dataTransferApi.previewImport(entity, file, signal),
  createExport: (
    payload: { entity: string; format: "csv" | "xlsx" },
    signal?: AbortSignal,
  ) => dataTransferApi.createExport(payload, signal),
};

