// src/features/hr/services/master/master-employment-statuses.service.ts

import { masterEmploymentStatusesApi } from "@/features/hr/api/master/master-employment-statuses.api";
import type {
  CreateMasterEmploymentStatusPayload,
  MasterEmploymentStatus,
  MasterEmploymentStatusQueryParams,
  UpdateMasterEmploymentStatusPayload,
} from "@/features/hr/types/master/master-employment-statuses.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterEmploymentStatusesService = {
  list: (
    params?: MasterEmploymentStatusQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterEmploymentStatus>> =>
    masterEmploymentStatusesApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterEmploymentStatus> =>
    masterEmploymentStatusesApi.detail(id, signal),

  create: (
    payload: CreateMasterEmploymentStatusPayload,
    signal?: AbortSignal,
  ): Promise<MasterEmploymentStatus> =>
    masterEmploymentStatusesApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterEmploymentStatusPayload,
    signal?: AbortSignal,
  ): Promise<MasterEmploymentStatus> =>
    masterEmploymentStatusesApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterEmploymentStatusesApi.remove(id, signal),
};

