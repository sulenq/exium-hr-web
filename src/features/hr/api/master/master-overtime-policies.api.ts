// src/features/hr/api/master/master-overtime-policies.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterOvertimePolicyPayload,
  MasterOvertimePolicy,
  MasterOvertimePolicyQueryParams,
  UpdateMasterOvertimePolicyPayload,
} from "@/features/hr/types/master/master-overtime-policies.type";
import { DUMMY_HR_MASTER_OVERTIME_POLICIES_ITEMS } from "@/shared/constants/dummy-data/hr/master/overtime-policies.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const MASTER_OVERTIME_POLICIES_ENDPOINT =
  "/api/v1/hr/master/overtime-policies";

const INITIAL_POLICIES: MasterOvertimePolicy[] =
  DUMMY_HR_MASTER_OVERTIME_POLICIES_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: idx === 0 ? "OT_WORKDAY" : "OT_HOLIDAY",
    name: item.name,
    calculationMethod: "multiplier",
    formulaSummary: item.formula,
    roundingMinutes: 30,
    maxDailyHours: idx === 0 ? 4 : 11,
    effectiveFrom: "2026-01-01",
    effectiveTo: null,
    isActive: true,
  }));

const baseCrud = createMasterCrudApi<
  MasterOvertimePolicy,
  MasterOvertimePolicyQueryParams,
  CreateMasterOvertimePolicyPayload,
  UpdateMasterOvertimePolicyPayload
>({
  endpoint: MASTER_OVERTIME_POLICIES_ENDPOINT,
  idPrefix: "ot-pol",
  initialDummyItems: INITIAL_POLICIES,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    item.formulaSummary.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    calculationMethod: payload.calculationMethod,
    formulaSummary: payload.formulaSummary,
    roundingMinutes: payload.roundingMinutes ?? 30,
    maxDailyHours: payload.maxDailyHours ?? 4,
    effectiveFrom: payload.effectiveFrom,
    effectiveTo: payload.effectiveTo ?? null,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

export const masterOvertimePoliciesApi = {
  ...baseCrud,
  bulkAssign: async (
    id: string,
    payload: { employeeIds: string[]; effectiveFrom: string },
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) return;
    await apiClient.post(
      `${MASTER_OVERTIME_POLICIES_ENDPOINT}/${encodeURIComponent(id)}/bulk-assign`,
      payload,
      { signal },
    );
  },
};

