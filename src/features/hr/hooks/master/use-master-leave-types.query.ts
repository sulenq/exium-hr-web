// src/features/hr/hooks/master/use-master-leave-types.query.ts

import { masterLeaveTypesService } from "@/features/hr/services/master/master-leave-types.service";
import type {
  CreateMasterLeaveTypePayload,
  MasterLeaveTypeQueryParams,
  UpdateMasterLeaveTypePayload,
} from "@/features/hr/types/master/master-leave-types.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "leave-types";

export function useMasterLeaveTypesQuery(params?: MasterLeaveTypeQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterLeaveTypesService.list(params, signal),
  });
}

export function useCreateMasterLeaveTypeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterLeaveTypePayload) =>
      masterLeaveTypesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterLeaveTypeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterLeaveTypePayload }) =>
      masterLeaveTypesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterLeaveTypeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterLeaveTypesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
