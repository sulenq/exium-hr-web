// src/features/hr/hooks/master/use-master-client-sites.query.ts

import { masterClientSitesService } from "@/features/hr/services/master/master-client-sites.service";
import type {
  ClientSiteCheckpoint,
  CreateMasterClientSitePayload,
  MasterClientSiteQueryParams,
  UpdateMasterClientSitePayload,
} from "@/features/hr/types/master/master-client-sites.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "client-sites";

export function useMasterClientSitesQuery(
  params?: MasterClientSiteQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterClientSitesService.list(params, signal),
  });
}

export function useCreateMasterClientSiteMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterClientSitePayload) =>
      masterClientSitesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterClientSiteMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterClientSitePayload;
    }) => masterClientSitesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterClientSiteMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterClientSitesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useClientSiteCheckpointsQuery(siteId?: string) {
  return useQuery({
    queryKey: queryKeys.hr.master.checkpoints(siteId ?? ""),
    queryFn: ({ signal }) =>
      masterClientSitesService.getCheckpoints(siteId!, signal),
    enabled: Boolean(siteId),
  });
}

export function useUpdateClientSiteCheckpointsMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      siteId: string;
      checkpoints: ClientSiteCheckpoint[];
    }) =>
      masterClientSitesService.updateCheckpoints(args.siteId, args.checkpoints),
    onSuccess: (_, args) => {
      void qc.invalidateQueries({
        queryKey: queryKeys.hr.master.checkpoints(args.siteId),
      });
    },
  });
}
