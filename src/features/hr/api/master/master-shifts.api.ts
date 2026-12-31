// src/features/hr/api/master/master-shifts.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterShiftPayload,
  MasterShift,
  MasterShiftQueryParams,
  UpdateMasterShiftPayload,
} from "@/features/hr/types/master/master-shifts.type";
import { DUMMY_HR_MASTER_SHIFTS_ITEMS } from "@/shared/constants/dummy-data/hr/master/shifts.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_SHIFTS_ENDPOINT = "/api/v1/hr/master/shifts";

const INITIAL_SHIFTS: MasterShift[] = DUMMY_HR_MASTER_SHIFTS_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: idx === 0 ? "PAGI" : idx === 1 ? "SIANG" : "MALAM",
    name: item.name,
    startTime: item.clockIn,
    endTime: item.clockOut,
    crossDay: item.clockOut < item.clockIn,
    breakMinutes: Number.parseInt(item.breakDuration, 10) || 60,
    lateToleranceMinutes: 15,
    earlyLeaveToleranceMinutes: 0,
    colorPalette: idx === 0 ? "blue" : idx === 1 ? "orange" : "purple",
    isActive: true,
  }),
);

export const masterShiftsApi = createMasterCrudApi<
  MasterShift,
  MasterShiftQueryParams,
  CreateMasterShiftPayload,
  UpdateMasterShiftPayload
>({
  endpoint: MASTER_SHIFTS_ENDPOINT,
  idPrefix: "shift",
  initialDummyItems: INITIAL_SHIFTS,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    startTime: payload.startTime,
    endTime: payload.endTime,
    crossDay: payload.crossDay ?? payload.endTime < payload.startTime,
    breakMinutes: payload.breakMinutes,
    lateToleranceMinutes: payload.lateToleranceMinutes ?? 15,
    earlyLeaveToleranceMinutes: payload.earlyLeaveToleranceMinutes ?? 0,
    colorPalette: payload.colorPalette ?? "blue",
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

