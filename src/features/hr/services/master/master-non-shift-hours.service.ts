// src/features/hr/services/master/master-non-shift-hours.service.ts

import { masterNonShiftHoursApi } from "@/features/hr/api/master/master-non-shift-hours.api";
import type {
  CreateMasterNonShiftHourPayload,
  MasterNonShiftHour,
  MasterNonShiftHourQueryParams,
  UpdateMasterNonShiftHourPayload,
} from "@/features/hr/types/master/master-non-shift-hours.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterNonShiftHoursService = {
  list: (
    params?: MasterNonShiftHourQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterNonShiftHour>> =>
    masterNonShiftHoursApi.list(params, signal),
  create: (
    payload: CreateMasterNonShiftHourPayload,
    signal?: AbortSignal,
  ): Promise<MasterNonShiftHour> =>
    masterNonShiftHoursApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterNonShiftHourPayload,
    signal?: AbortSignal,
  ): Promise<MasterNonShiftHour> =>
    masterNonShiftHoursApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterNonShiftHoursApi.remove(id, signal),
};

