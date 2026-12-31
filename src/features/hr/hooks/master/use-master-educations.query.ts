// src/features/hr/hooks/master/use-master-educations.query.ts

import { masterEducationsService } from "@/features/hr/services/master/master-educations.service";
import type {
  CreateMasterEducationPayload,
  MasterEducationQueryParams,
  UpdateMasterEducationPayload,
} from "@/features/hr/types/master/master-educations.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "educations";

export function useMasterEducationsQuery(params?: MasterEducationQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterEducationsService.list(params, signal),
  });
}

export function useCreateMasterEducationMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterEducationPayload) =>
      masterEducationsService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterEducationMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterEducationPayload }) =>
      masterEducationsService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterEducationMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterEducationsService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
