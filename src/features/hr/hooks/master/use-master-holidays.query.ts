// src/features/hr/hooks/master/use-master-holidays.query.ts

import { masterHolidaysService } from "@/features/hr/services/master/master-holidays.service";
import type {
  CreateMasterHolidayPayload,
  MasterHolidayQueryParams,
  UpdateMasterHolidayPayload,
} from "@/features/hr/types/master/master-holidays.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "holidays";

export function useMasterHolidaysQuery(params?: MasterHolidayQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterHolidaysService.list(params, signal),
  });
}

export function useCreateMasterHolidayMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterHolidayPayload) =>
      masterHolidaysService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterHolidayMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterHolidayPayload }) =>
      masterHolidaysService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterHolidayMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterHolidaysService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
