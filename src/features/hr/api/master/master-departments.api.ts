// src/features/hr/api/master/master-departments.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterDepartmentPayload,
  MasterDepartment,
  MasterDepartmentQueryParams,
  UpdateMasterDepartmentPayload,
} from "@/features/hr/types/master/master-departments.type";
import { DUMMY_HR_MASTER_DEPARTMENTS_ITEMS } from "@/shared/constants/dummy-data/hr/master/departments.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_DEPARTMENTS_ENDPOINT = "/api/v1/hr/master/departments";

const INITIAL_DEPARTMENTS: MasterDepartment[] =
  DUMMY_HR_MASTER_DEPARTMENTS_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: `DEPT-${String(idx + 1).padStart(2, "0")}`,
    name: item.name,
    headEmployeeName: item.head,
    employeeCount: item.employees,
    isActive: true,
  }));

export const masterDepartmentsApi = createMasterCrudApi<
  MasterDepartment,
  MasterDepartmentQueryParams,
  CreateMasterDepartmentPayload,
  UpdateMasterDepartmentPayload
>({
  endpoint: MASTER_DEPARTMENTS_ENDPOINT,
  idPrefix: "dept",
  initialDummyItems: INITIAL_DEPARTMENTS,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    (item.headEmployeeName?.toLowerCase().includes(q) ?? false),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    parentDepartmentId: payload.parentDepartmentId ?? null,
    headEmployeeId: payload.headEmployeeId ?? null,
    headEmployeeName: null,
    employeeCount: 0,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

