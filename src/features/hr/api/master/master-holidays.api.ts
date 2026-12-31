// src/features/hr/api/master/master-holidays.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterHolidayPayload,
  MasterHoliday,
  MasterHolidayQueryParams,
  UpdateMasterHolidayPayload,
} from "@/features/hr/types/master/master-holidays.type";
import { DUMMY_HR_MASTER_HOLIDAYS_ITEMS } from "@/shared/constants/dummy-data/hr/master/holidays.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_HOLIDAYS_ENDPOINT = "/api/v1/hr/master/holidays";

const INITIAL_HOLIDAYS: MasterHoliday[] = DUMMY_HR_MASTER_HOLIDAYS_ITEMS.map(
  (item) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    name: item.name,
    date: item.date,
    type: item.type === "Nasional" ? "national" : "joint_leave",
    deductsAnnualLeave: false,
    notes: null,
  }),
);

export const masterHolidaysApi = createMasterCrudApi<
  MasterHoliday,
  MasterHolidayQueryParams,
  CreateMasterHolidayPayload,
  UpdateMasterHolidayPayload
>({
  endpoint: MASTER_HOLIDAYS_ENDPOINT,
  idPrefix: "holiday",
  initialDummyItems: INITIAL_HOLIDAYS,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) || item.date.includes(q),
  filterPredicate: (item, params) => {
    if (params?.year && !item.date.startsWith(String(params.year)))
      return false;
    if (params?.type && item.type !== params.type) return false;
    return true;
  },
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    name: payload.name,
    date: payload.date,
    type: payload.type,
    deductsAnnualLeave: payload.deductsAnnualLeave ?? false,
    notes: payload.notes ?? null,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});
