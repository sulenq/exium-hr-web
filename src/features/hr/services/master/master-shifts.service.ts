// src/features/hr/services/master/master-shifts.service.ts

import { masterShiftsApi } from "@/features/hr/api/master/master-shifts.api";
import type {
  CreateMasterShiftPayload,
  MasterShift,
  MasterShiftQueryParams,
  UpdateMasterShiftPayload,
} from "@/features/hr/types/master/master-shifts.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterShiftsService = {
  list: (
    params?: MasterShiftQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterShift>> =>
    masterShiftsApi.list(params, signal),
  detail: (id: string, signal?: AbortSignal): Promise<MasterShift> =>
    masterShiftsApi.detail(id, signal),
  create: (
    payload: CreateMasterShiftPayload,
    signal?: AbortSignal,
  ): Promise<MasterShift> => masterShiftsApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterShiftPayload,
    signal?: AbortSignal,
  ): Promise<MasterShift> => masterShiftsApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterShiftsApi.remove(id, signal),
};

