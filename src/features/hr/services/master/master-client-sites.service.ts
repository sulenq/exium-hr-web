// src/features/hr/services/master/master-client-sites.service.ts

import { masterClientSitesApi } from "@/features/hr/api/master/master-client-sites.api";
import type {
  ClientSiteCheckpoint,
  CreateMasterClientSitePayload,
  MasterClientSite,
  MasterClientSiteQueryParams,
  UpdateMasterClientSitePayload,
} from "@/features/hr/types/master/master-client-sites.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterClientSitesService = {
  list: (
    params?: MasterClientSiteQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterClientSite>> =>
    masterClientSitesApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterClientSite> =>
    masterClientSitesApi.detail(id, signal),

  create: (
    payload: CreateMasterClientSitePayload,
    signal?: AbortSignal,
  ): Promise<MasterClientSite> => masterClientSitesApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterClientSitePayload,
    signal?: AbortSignal,
  ): Promise<MasterClientSite> =>
    masterClientSitesApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterClientSitesApi.remove(id, signal),

  getCheckpoints: (
    siteId: string,
    signal?: AbortSignal,
  ): Promise<ClientSiteCheckpoint[]> =>
    masterClientSitesApi.getCheckpoints(siteId, signal),

  updateCheckpoints: (
    siteId: string,
    checkpoints: ClientSiteCheckpoint[],
    signal?: AbortSignal,
  ): Promise<ClientSiteCheckpoint[]> =>
    masterClientSitesApi.updateCheckpoints(siteId, checkpoints, signal),
};

