// src/features/hr/api/master/master-positions.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterPositionPayload,
  MasterPosition,
  MasterPositionQueryParams,
  UpdateMasterPositionPayload,
} from "@/features/hr/types/master/master-positions.type";
import { DUMMY_HR_MASTER_POSITIONS_ITEMS } from "@/shared/constants/dummy-data/hr/master/positions.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_POSITIONS_ENDPOINT = "/api/v1/hr/master/positions";

const INITIAL_POSITIONS: MasterPosition[] = DUMMY_HR_MASTER_POSITIONS_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: `POS-${String(idx + 1).padStart(2, "0")}`,
    name: item.name,
    level: item.level,
    grade: item.grade,
    isActive: true,
  }),
);

export const masterPositionsApi = createMasterCrudApi<
  MasterPosition,
  MasterPositionQueryParams,
  CreateMasterPositionPayload,
  UpdateMasterPositionPayload
>({
  endpoint: MASTER_POSITIONS_ENDPOINT,
  idPrefix: "pos",
  initialDummyItems: INITIAL_POSITIONS,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    item.level.toLowerCase().includes(q) ||
    item.grade.toLowerCase().includes(q),
  filterPredicate: (item, params) => {
    if (params?.isActive !== undefined && item.isActive !== params.isActive) {
      return false;
    }
    if (params?.departmentId && item.departmentId !== params.departmentId) {
      return false;
    }
    return true;
  },
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    level: payload.level,
    grade: payload.grade,
    departmentId: payload.departmentId ?? null,
    defaultPayrollStructureId: payload.defaultPayrollStructureId ?? null,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

