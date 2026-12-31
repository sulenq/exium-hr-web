// src/features/hr/types/master/master-client-sites.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type ClientSiteStatus =
  "active" | "understaffed" | "expiring" | "archived";

export type ClientSiteCheckpoint = {
  id: string;
  order: number;
  name: string;
  qrCodeToken: string;
  notes?: string | null;
};

export type MasterClientSite = AuditFields & {
  id: string;
  clientName: string;
  siteCode: string;
  siteName: string;
  picName?: string | null;
  branchId?: string | null;
  city: string;
  umkAmount: number;
  contractStart: string;
  contractEnd: string;
  requiredHeadcount: number;
  assignedHeadcount: number;
  cutoffDay: number;
  latitude?: number | null;
  longitude?: number | null;
  geofenceRadiusMeters: number;
  checkpoints: ClientSiteCheckpoint[];
  status: ClientSiteStatus;
};

export type MasterClientSiteQueryParams = PaginatedParams & {
  status?: ClientSiteStatus;
  branchId?: string;
};

export type CreateMasterClientSitePayload = {
  clientName: string;
  siteCode: string;
  siteName: string;
  picName?: string | null;
  branchId?: string | null;
  city: string;
  umkAmount: number;
  contractStart: string;
  contractEnd: string;
  requiredHeadcount: number;
  cutoffDay: number;
  latitude?: number | null;
  longitude?: number | null;
  geofenceRadiusMeters?: number;
};

export type UpdateMasterClientSitePayload =
  Partial<CreateMasterClientSitePayload> & {
    status?: ClientSiteStatus;
  };
