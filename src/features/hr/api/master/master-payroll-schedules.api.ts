// src/features/hr/api/master/master-payroll-schedules.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterPayrollSchedulePayload,
  MasterPayrollSchedule,
  MasterPayrollScheduleQueryParams,
  UpdateMasterPayrollSchedulePayload,
} from "@/features/hr/types/master/master-payroll-schedules.type";
import { DUMMY_HR_MASTER_PAYROLL_SCHEDULES_ITEMS } from "@/shared/constants/dummy-data/hr/master/payroll-schedules.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_PAYROLL_SCHEDULES_ENDPOINT =
  "/api/v1/hr/master/payroll-schedules";

const INITIAL_SCHEDULES: MasterPayrollSchedule[] =
  DUMMY_HR_MASTER_PAYROLL_SCHEDULES_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: idx === 0 ? "MONTHLY" : "DAILY_CONTRACT",
    name: item.name,
    cutoffStartDay: idx === 0 ? 21 : 1,
    cutoffEndDay: idx === 0 ? 20 : 30,
    payDay: idx === 0 ? 25 : 5,
    prorateMethod: idx === 0 ? "working_days" : "calendar_days",
    isDefault: idx === 0,
    isActive: true,
  }));

export const masterPayrollSchedulesApi = createMasterCrudApi<
  MasterPayrollSchedule,
  MasterPayrollScheduleQueryParams,
  CreateMasterPayrollSchedulePayload,
  UpdateMasterPayrollSchedulePayload
>({
  endpoint: MASTER_PAYROLL_SCHEDULES_ENDPOINT,
  idPrefix: "pay-sched",
  initialDummyItems: INITIAL_SCHEDULES,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    cutoffStartDay: payload.cutoffStartDay,
    cutoffEndDay: payload.cutoffEndDay,
    payDay: payload.payDay,
    prorateMethod: payload.prorateMethod,
    isDefault: payload.isDefault ?? false,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

