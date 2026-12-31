// src/features/hr/hooks/master/use-master-shifts.query.ts

import { masterShiftsService } from "@/features/hr/services/master/master-shifts.service";
import type {
  CreateMasterShiftPayload,
  MasterShiftQueryParams,
  UpdateMasterShiftPayload,
} from "@/features/hr/types/master/master-shifts.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "shifts";

export function useMasterShiftsQuery(params?: MasterShiftQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterShiftsService.list(params, signal),
  });
}

export function useCreateMasterShiftMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterShiftPayload) =>
      masterShiftsService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterShiftMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterShiftPayload }) =>
      masterShiftsService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterShiftMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterShiftsService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
