// src/features/hr/services/master/master-departments.service.ts

import { masterDepartmentsApi } from "@/features/hr/api/master/master-departments.api";
import type {
  CreateMasterDepartmentPayload,
  MasterDepartment,
  MasterDepartmentQueryParams,
  UpdateMasterDepartmentPayload,
} from "@/features/hr/types/master/master-departments.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterDepartmentsService = {
  list: (
    params?: MasterDepartmentQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterDepartment>> =>
    masterDepartmentsApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterDepartment> =>
    masterDepartmentsApi.detail(id, signal),

  create: (
    payload: CreateMasterDepartmentPayload,
    signal?: AbortSignal,
  ): Promise<MasterDepartment> => masterDepartmentsApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterDepartmentPayload,
    signal?: AbortSignal,
  ): Promise<MasterDepartment> =>
    masterDepartmentsApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterDepartmentsApi.remove(id, signal),
};

