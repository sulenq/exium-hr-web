// src/features/hr/services/master/master-branches.service.ts

import { masterBranchesApi } from "@/features/hr/api/master/master-branches.api";
import type {
  CreateMasterBranchPayload,
  MasterBranch,
  MasterBranchQueryParams,
  UpdateMasterBranchPayload,
} from "@/features/hr/types/master/master-branches.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterBranchesService = {
  list: (
    params?: MasterBranchQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterBranch>> =>
    masterBranchesApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterBranch> =>
    masterBranchesApi.detail(id, signal),

  create: (
    payload: CreateMasterBranchPayload,
    signal?: AbortSignal,
  ): Promise<MasterBranch> => masterBranchesApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterBranchPayload,
    signal?: AbortSignal,
  ): Promise<MasterBranch> => masterBranchesApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterBranchesApi.remove(id, signal),
};

