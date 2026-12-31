// src/features/hr/services/master/master-lookup-tables.service.ts

import { masterLookupTablesApi } from "@/features/hr/api/master/master-lookup-tables.api";
import type {
  CreateMasterLookupTablePayload,
  MasterLookupTable,
  MasterLookupTableQueryParams,
  UpdateMasterLookupTablePayload,
} from "@/features/hr/types/master/master-lookup-tables.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterLookupTablesService = {
  list: (
    params?: MasterLookupTableQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterLookupTable>> =>
    masterLookupTablesApi.list(params, signal),
  detail: (id: string, signal?: AbortSignal): Promise<MasterLookupTable> =>
    masterLookupTablesApi.detail(id, signal),
  create: (
    payload: CreateMasterLookupTablePayload,
    signal?: AbortSignal,
  ): Promise<MasterLookupTable> =>
    masterLookupTablesApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterLookupTablePayload,
    signal?: AbortSignal,
  ): Promise<MasterLookupTable> =>
    masterLookupTablesApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterLookupTablesApi.remove(id, signal),
};
