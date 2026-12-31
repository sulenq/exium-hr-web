// src/features/hr/hooks/master/use-master-positions.query.ts

import { masterPositionsService } from "@/features/hr/services/master/master-positions.service";
import type {
  CreateMasterPositionPayload,
  MasterPositionQueryParams,
  UpdateMasterPositionPayload,
} from "@/features/hr/types/master/master-positions.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "positions";

export function useMasterPositionsQuery(params?: MasterPositionQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterPositionsService.list(params, signal),
  });
}

export function useCreateMasterPositionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterPositionPayload) =>
      masterPositionsService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterPositionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterPositionPayload }) =>
      masterPositionsService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterPositionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterPositionsService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
