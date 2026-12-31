// src/features/hr/types/master/master-branches.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterBranch = AuditFields & {
  id: string;
  code: string;
  name: string;
  city: string;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  geofenceRadiusMeters: number;
  timezone: string;
  isActive: boolean;
};

export type MasterBranchQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterBranchPayload = {
  code: string;
  name: string;
  city: string;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  geofenceRadiusMeters: number;
  timezone?: string;
  isActive?: boolean;
};

export type UpdateMasterBranchPayload = Partial<CreateMasterBranchPayload>;

