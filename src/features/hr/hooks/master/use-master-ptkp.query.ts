// src/features/hr/hooks/master/use-master-ptkp.query.ts

import { masterPtkpService } from "@/features/hr/services/master/master-ptkp.service";
import type {
  CreateMasterPtkpPayload,
  MasterPtkpQueryParams,
  UpdateMasterPtkpPayload,
} from "@/features/hr/types/master/master-ptkp.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "ptkp";

export function useMasterPtkpQuery(params?: MasterPtkpQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterPtkpService.list(params, signal),
  });
}

export function useCreateMasterPtkpMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterPtkpPayload) =>
      masterPtkpService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterPtkpMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterPtkpPayload }) =>
      masterPtkpService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterPtkpMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterPtkpService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
