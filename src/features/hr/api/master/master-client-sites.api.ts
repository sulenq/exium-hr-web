// src/features/hr/api/master/master-client-sites.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  ClientSiteCheckpoint,
  CreateMasterClientSitePayload,
  MasterClientSite,
  MasterClientSiteQueryParams,
  UpdateMasterClientSitePayload,
} from "@/features/hr/types/master/master-client-sites.type";
import { DUMMY_HR_MASTER_CLIENT_SITES_ITEMS } from "@/shared/constants/dummy-data/hr/master/client-sites.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type { ApiResponse } from "@/shared/types/common-response.type";
import {
  createClientAuditStamp,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const MASTER_CLIENT_SITES_ENDPOINT = "/api/v1/hr/master/client-sites";

const INITIAL_SITES: MasterClientSite[] =
  DUMMY_HR_MASTER_CLIENT_SITES_ITEMS.map((item, idx) => {
    const [assignedRaw, requiredRaw] = item.headcountLabel
      .split("/")
      .map((s) => Number.parseInt(s.trim(), 10) || 0);
    const umkDigits = Number(item.umkLabel.replace(/\D/g, "")) || 0;
    const cutoff = Number.parseInt(item.cutoffDay.replace(/\D/g, ""), 10) || 25;

    return {
      ...createClientAuditStamp("System Seed"),
      id: item.id,
      clientName: item.clientName,
      siteCode: `SITE-${String(idx + 1).padStart(2, "0")}`,
      siteName: item.siteName,
      picName: item.picName,
      branchId: idx === 1 ? "2" : "1",
      city: item.city,
      umkAmount: umkDigits,
      contractStart:
        idx === 2 ? "2025-11-01" : idx === 1 ? "2026-03-01" : "2026-01-01",
      contractEnd:
        idx === 2 ? "2027-01-31" : idx === 1 ? "2027-02-28" : "2026-12-31",
      requiredHeadcount: requiredRaw,
      assignedHeadcount: assignedRaw,
      cutoffDay: cutoff,
      geofenceRadiusMeters: 150,
      checkpoints: [
        {
          id: `${item.id}-cp-1`,
          order: 1,
          name: "Pos Lobby Utama",
          qrCodeToken: `QR-${item.id.toUpperCase()}-01`,
          notes: "Wajib scan tiap 2 jam",
        },
        {
          id: `${item.id}-cp-2`,
          order: 2,
          name: "Pos Parkir / Gerbang Belakang",
          qrCodeToken: `QR-${item.id.toUpperCase()}-02`,
          notes: null,
        },
      ],
      status:
        item.status === "Aktif"
          ? "active"
          : item.status.startsWith("Kurang")
            ? "understaffed"
            : "expiring",
    };
  });

const baseCrud = createMasterCrudApi<
  MasterClientSite,
  MasterClientSiteQueryParams,
  CreateMasterClientSitePayload,
  UpdateMasterClientSitePayload
>({
  endpoint: MASTER_CLIENT_SITES_ENDPOINT,
  idPrefix: "site",
  initialDummyItems: INITIAL_SITES,
  searchPredicate: (item, q) =>
    item.clientName.toLowerCase().includes(q) ||
    item.siteName.toLowerCase().includes(q) ||
    item.siteCode.toLowerCase().includes(q) ||
    item.city.toLowerCase().includes(q),
  filterPredicate: (item, params) => {
    if (params?.status && item.status !== params.status) return false;
    if (params?.branchId && item.branchId !== params.branchId) return false;
    return true;
  },
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    clientName: payload.clientName,
    siteCode: payload.siteCode,
    siteName: payload.siteName,
    picName: payload.picName ?? null,
    branchId: payload.branchId ?? null,
    city: payload.city,
    umkAmount: payload.umkAmount,
    contractStart: payload.contractStart,
    contractEnd: payload.contractEnd,
    requiredHeadcount: payload.requiredHeadcount,
    assignedHeadcount: 0,
    cutoffDay: payload.cutoffDay,
    latitude: payload.latitude ?? null,
    longitude: payload.longitude ?? null,
    geofenceRadiusMeters: payload.geofenceRadiusMeters ?? 150,
    checkpoints: [],
    status: "active",
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

const dummyCheckpointsMap = new Map<string, ClientSiteCheckpoint[]>(
  INITIAL_SITES.map((s) => [s.id, s.checkpoints]),
);

export const masterClientSitesApi = {
  ...baseCrud,

  getCheckpoints: async (
    siteId: string,
    signal?: AbortSignal,
  ): Promise<ClientSiteCheckpoint[]> => {
    if (isDummyDataEnabled()) {
      return dummyCheckpointsMap.get(siteId) ?? [];
    }
    const response = await apiClient.get<ApiResponse<ClientSiteCheckpoint[]>>(
      `${MASTER_CLIENT_SITES_ENDPOINT}/${encodeURIComponent(siteId)}/checkpoints`,
      { signal },
    );
    return unwrapApiData(response);
  },

  updateCheckpoints: async (
    siteId: string,
    checkpoints: ClientSiteCheckpoint[],
    signal?: AbortSignal,
  ): Promise<ClientSiteCheckpoint[]> => {
    if (isDummyDataEnabled()) {
      dummyCheckpointsMap.set(siteId, checkpoints);
      return checkpoints;
    }
    const response = await apiClient.put<ApiResponse<ClientSiteCheckpoint[]>>(
      `${MASTER_CLIENT_SITES_ENDPOINT}/${encodeURIComponent(siteId)}/checkpoints`,
      { checkpoints },
      { signal },
    );
    return unwrapApiData(response);
  },
};
