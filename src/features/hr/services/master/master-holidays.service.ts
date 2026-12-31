// src/features/hr/services/master/master-holidays.service.ts

import { masterHolidaysApi } from "@/features/hr/api/master/master-holidays.api";
import type {
  CreateMasterHolidayPayload,
  MasterHoliday,
  MasterHolidayQueryParams,
  UpdateMasterHolidayPayload,
} from "@/features/hr/types/master/master-holidays.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterHolidaysService = {
  list: (
    params?: MasterHolidayQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterHoliday>> =>
    masterHolidaysApi.list(params, signal),
  create: (
    payload: CreateMasterHolidayPayload,
    signal?: AbortSignal,
  ): Promise<MasterHoliday> => masterHolidaysApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterHolidayPayload,
    signal?: AbortSignal,
  ): Promise<MasterHoliday> => masterHolidaysApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterHolidaysApi.remove(id, signal),
};

