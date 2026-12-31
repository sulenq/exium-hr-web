// src/features/hr/api/master/master-branches.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterBranchPayload,
  MasterBranch,
  MasterBranchQueryParams,
  UpdateMasterBranchPayload,
} from "@/features/hr/types/master/master-branches.type";
import { DUMMY_HR_MASTER_BRANCHES_ITEMS } from "@/shared/constants/dummy-data/hr/master/branches.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_BRANCHES_ENDPOINT = "/api/v1/hr/master/branches";

const INITIAL_BRANCHES: MasterBranch[] = DUMMY_HR_MASTER_BRANCHES_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: `BR-${String(idx + 1).padStart(2, "0")}`,
    name: item.name,
    city: item.city,
    address: `${item.name}, ${item.city}`,
    geofenceRadiusMeters: Number.parseInt(item.radius, 10) || 100,
    timezone: "Asia/Jakarta",
    isActive: item.status === "Aktif",
  }),
);

export const masterBranchesApi = createMasterCrudApi<
  MasterBranch,
  MasterBranchQueryParams,
  CreateMasterBranchPayload,
  UpdateMasterBranchPayload
>({
  endpoint: MASTER_BRANCHES_ENDPOINT,
  idPrefix: "branch",
  initialDummyItems: INITIAL_BRANCHES,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    item.city.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    city: payload.city,
    address: payload.address ?? null,
    latitude: payload.latitude ?? null,
    longitude: payload.longitude ?? null,
    geofenceRadiusMeters: payload.geofenceRadiusMeters,
    timezone: payload.timezone ?? "Asia/Jakarta",
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

