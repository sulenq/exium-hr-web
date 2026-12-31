// src/features/hr/hooks/master/use-master-non-shift-hours.query.ts

import { masterNonShiftHoursService } from "@/features/hr/services/master/master-non-shift-hours.service";
import type {
  CreateMasterNonShiftHourPayload,
  MasterNonShiftHourQueryParams,
  UpdateMasterNonShiftHourPayload,
} from "@/features/hr/types/master/master-non-shift-hours.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "non-shift-hours";

export function useMasterNonShiftHoursQuery(
  params?: MasterNonShiftHourQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterNonShiftHoursService.list(params, signal),
  });
}

export function useCreateMasterNonShiftHourMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterNonShiftHourPayload) =>
      masterNonShiftHoursService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterNonShiftHourMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterNonShiftHourPayload;
    }) => masterNonShiftHoursService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterNonShiftHourMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterNonShiftHoursService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
