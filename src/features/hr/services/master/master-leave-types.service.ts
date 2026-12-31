// src/features/hr/services/master/master-leave-types.service.ts

import { masterLeaveTypesApi } from "@/features/hr/api/master/master-leave-types.api";
import type {
  CreateMasterLeaveTypePayload,
  MasterLeaveType,
  MasterLeaveTypeQueryParams,
  UpdateMasterLeaveTypePayload,
} from "@/features/hr/types/master/master-leave-types.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterLeaveTypesService = {
  list: (
    params?: MasterLeaveTypeQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterLeaveType>> =>
    masterLeaveTypesApi.list(params, signal),
  create: (
    payload: CreateMasterLeaveTypePayload,
    signal?: AbortSignal,
  ): Promise<MasterLeaveType> => masterLeaveTypesApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterLeaveTypePayload,
    signal?: AbortSignal,
  ): Promise<MasterLeaveType> =>
    masterLeaveTypesApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterLeaveTypesApi.remove(id, signal),
};

