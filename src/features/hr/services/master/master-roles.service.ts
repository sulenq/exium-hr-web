// src/features/hr/services/master/master-roles.service.ts

import { masterRolesApi } from "@/features/hr/api/master/master-roles.api";
import type {
  CreateMasterRolePayload,
  HrPermissionDefinition,
  MasterRole,
  MasterRoleQueryParams,
  UpdateMasterRolePayload,
} from "@/features/hr/types/master/master-roles.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterRolesService = {
  list: (
    params?: MasterRoleQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterRole>> =>
    masterRolesApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterRole> =>
    masterRolesApi.detail(id, signal),

  create: (
    payload: CreateMasterRolePayload,
    signal?: AbortSignal,
  ): Promise<MasterRole> => masterRolesApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterRolePayload,
    signal?: AbortSignal,
  ): Promise<MasterRole> => masterRolesApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterRolesApi.remove(id, signal),

  getPermissions: (signal?: AbortSignal): Promise<HrPermissionDefinition[]> =>
    masterRolesApi.getPermissions(signal),
};

