// src/features/hr/api/master/master-non-shift-hours.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterNonShiftHourPayload,
  MasterNonShiftHour,
  MasterNonShiftHourQueryParams,
  UpdateMasterNonShiftHourPayload,
} from "@/features/hr/types/master/master-non-shift-hours.type";
import { DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS } from "@/shared/constants/dummy-data/hr/master/non-shift-hours.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_NON_SHIFT_HOURS_ENDPOINT =
  "/api/v1/hr/master/non-shift-hours";

const INITIAL_ITEMS: MasterNonShiftHour[] =
  DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS.map((item) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    name: item.days,
    workHours: item.workHours,
    breakHours: item.breakHours,
    lateToleranceMinutes: 15,
    isActive: true,
  }));

export const masterNonShiftHoursApi = createMasterCrudApi<
  MasterNonShiftHour,
  MasterNonShiftHourQueryParams,
  CreateMasterNonShiftHourPayload,
  UpdateMasterNonShiftHourPayload
>({
  endpoint: MASTER_NON_SHIFT_HOURS_ENDPOINT,
  idPrefix: "nonshift",
  initialDummyItems: INITIAL_ITEMS,
  searchPredicate: (item, q) => item.name.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    name: payload.name,
    workHours: payload.workHours,
    breakHours: payload.breakHours,
    lateToleranceMinutes: payload.lateToleranceMinutes ?? 15,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

