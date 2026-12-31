// src/features/hr/api/master/master-leave-types.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterLeaveTypePayload,
  MasterLeaveType,
  MasterLeaveTypeQueryParams,
  UpdateMasterLeaveTypePayload,
} from "@/features/hr/types/master/master-leave-types.type";
import { DUMMY_HR_MASTER_LEAVE_TYPES_ITEMS } from "@/shared/constants/dummy-data/hr/master/leave-types.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_LEAVE_TYPES_ENDPOINT = "/api/v1/hr/master/leave-types";

const INITIAL_LEAVE_TYPES: MasterLeaveType[] =
  DUMMY_HR_MASTER_LEAVE_TYPES_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: idx === 0 ? "ANNUAL" : idx === 1 ? "SICK" : "UNPAID",
    name: item.name,
    ruleDescription: item.rule,
    defaultQuotaDays: idx === 0 ? 12 : 0,
    isPaid: item.payType === "Berbayar",
    deductsAnnualQuota: idx === 0,
    requiresAttachment: idx === 1,
    maxCarryForwardDays: idx === 0 ? 6 : 0,
    minNoticeDays: idx === 0 ? 3 : 0,
    isActive: true,
  }));

export const masterLeaveTypesApi = createMasterCrudApi<
  MasterLeaveType,
  MasterLeaveTypeQueryParams,
  CreateMasterLeaveTypePayload,
  UpdateMasterLeaveTypePayload
>({
  endpoint: MASTER_LEAVE_TYPES_ENDPOINT,
  idPrefix: "leave-type",
  initialDummyItems: INITIAL_LEAVE_TYPES,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    ruleDescription: payload.ruleDescription ?? "",
    defaultQuotaDays: payload.defaultQuotaDays,
    isPaid: payload.isPaid,
    deductsAnnualQuota: payload.deductsAnnualQuota ?? false,
    requiresAttachment: payload.requiresAttachment ?? false,
    maxCarryForwardDays: payload.maxCarryForwardDays ?? 0,
    minNoticeDays: payload.minNoticeDays ?? 0,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

