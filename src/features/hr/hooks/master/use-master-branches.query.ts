// src/features/hr/hooks/master/use-master-branches.query.ts

import { masterBranchesService } from "@/features/hr/services/master/master-branches.service";
import type {
  CreateMasterBranchPayload,
  MasterBranchQueryParams,
  UpdateMasterBranchPayload,
} from "@/features/hr/types/master/master-branches.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "branches";

export function useMasterBranchesQuery(params?: MasterBranchQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterBranchesService.list(params, signal),
  });
}

export function useCreateMasterBranchMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterBranchPayload) =>
      masterBranchesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterBranchMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterBranchPayload }) =>
      masterBranchesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterBranchMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterBranchesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
