// src/features/hr/types/master/master-roles.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type HrPermissionDefinition = {
  key: string;
  module: string;
  label: string;
};

export type MasterRole = AuditFields & {
  id: string;
  code: string;
  name: string;
  description: string;
  permissionKeys: string[];
  userCount: number;
  isSystemRole: boolean;
};

export type MasterRoleQueryParams = PaginatedParams;

export type CreateMasterRolePayload = {
  code: string;
  name: string;
  description?: string;
  permissionKeys: string[];
};

export type UpdateMasterRolePayload = Partial<CreateMasterRolePayload>;

