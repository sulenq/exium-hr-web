// src/features/hr/services/master/master-positions.service.ts

import { masterPositionsApi } from "@/features/hr/api/master/master-positions.api";
import type {
  CreateMasterPositionPayload,
  MasterPosition,
  MasterPositionQueryParams,
  UpdateMasterPositionPayload,
} from "@/features/hr/types/master/master-positions.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterPositionsService = {
  list: (
    params?: MasterPositionQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterPosition>> =>
    masterPositionsApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterPosition> =>
    masterPositionsApi.detail(id, signal),

  create: (
    payload: CreateMasterPositionPayload,
    signal?: AbortSignal,
  ): Promise<MasterPosition> => masterPositionsApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterPositionPayload,
    signal?: AbortSignal,
  ): Promise<MasterPosition> => masterPositionsApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterPositionsApi.remove(id, signal),
};
