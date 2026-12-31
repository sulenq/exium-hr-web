// src/features/hr/services/master/master-ptkp.service.ts

import { masterPtkpApi } from "@/features/hr/api/master/master-ptkp.api";
import type {
  CreateMasterPtkpPayload,
  MasterPtkp,
  MasterPtkpQueryParams,
  UpdateMasterPtkpPayload,
} from "@/features/hr/types/master/master-ptkp.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterPtkpService = {
  list: (
    params?: MasterPtkpQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterPtkp>> =>
    masterPtkpApi.list(params, signal),
  create: (
    payload: CreateMasterPtkpPayload,
    signal?: AbortSignal,
  ): Promise<MasterPtkp> => masterPtkpApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterPtkpPayload,
    signal?: AbortSignal,
  ): Promise<MasterPtkp> => masterPtkpApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterPtkpApi.remove(id, signal),
};

