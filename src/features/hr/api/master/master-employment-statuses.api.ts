// src/features/hr/api/master/master-employment-statuses.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterEmploymentStatusPayload,
  MasterEmploymentStatus,
  MasterEmploymentStatusQueryParams,
  UpdateMasterEmploymentStatusPayload,
} from "@/features/hr/types/master/master-employment-statuses.type";
import { DUMMY_HR_MASTER_EMPLOYMENT_STATUSES_ITEMS } from "@/shared/constants/dummy-data/hr/master/employment-statuses.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_EMPLOYMENT_STATUSES_ENDPOINT =
  "/api/v1/hr/master/employment-statuses";

const INITIAL_STATUSES: MasterEmploymentStatus[] =
  DUMMY_HR_MASTER_EMPLOYMENT_STATUSES_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: idx === 0 ? "PKWTT" : idx === 1 ? "PKWT" : "INTERN",
    name: item.name,
    description: item.description,
    isContractBased: idx !== 0,
    requiresEndDate: idx !== 0,
    employeeCount: item.employees,
    isActive: true,
  }));

export const masterEmploymentStatusesApi = createMasterCrudApi<
  MasterEmploymentStatus,
  MasterEmploymentStatusQueryParams,
  CreateMasterEmploymentStatusPayload,
  UpdateMasterEmploymentStatusPayload
>({
  endpoint: MASTER_EMPLOYMENT_STATUSES_ENDPOINT,
  idPrefix: "emp-status",
  initialDummyItems: INITIAL_STATUSES,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    description: payload.description ?? "",
    isContractBased: payload.isContractBased ?? false,
    requiresEndDate: payload.requiresEndDate ?? false,
    employeeCount: 0,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

