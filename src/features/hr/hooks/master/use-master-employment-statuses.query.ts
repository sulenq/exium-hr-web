// src/features/hr/hooks/master/use-master-employment-statuses.query.ts

import { masterEmploymentStatusesService } from "@/features/hr/services/master/master-employment-statuses.service";
import type {
  CreateMasterEmploymentStatusPayload,
  MasterEmploymentStatusQueryParams,
  UpdateMasterEmploymentStatusPayload,
} from "@/features/hr/types/master/master-employment-statuses.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "employment-statuses";

export function useMasterEmploymentStatusesQuery(
  params?: MasterEmploymentStatusQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) =>
      masterEmploymentStatusesService.list(params, signal),
  });
}

export function useCreateMasterEmploymentStatusMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterEmploymentStatusPayload) =>
      masterEmploymentStatusesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterEmploymentStatusMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterEmploymentStatusPayload;
    }) => masterEmploymentStatusesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterEmploymentStatusMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterEmploymentStatusesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
