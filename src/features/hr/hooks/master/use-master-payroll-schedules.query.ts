// src/features/hr/hooks/master/use-master-payroll-schedules.query.ts

import { masterPayrollSchedulesService } from "@/features/hr/services/master/master-payroll-schedules.service";
import type {
  CreateMasterPayrollSchedulePayload,
  MasterPayrollScheduleQueryParams,
  UpdateMasterPayrollSchedulePayload,
} from "@/features/hr/types/master/master-payroll-schedules.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "payroll-schedules";

export function useMasterPayrollSchedulesQuery(
  params?: MasterPayrollScheduleQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterPayrollSchedulesService.list(params, signal),
  });
}

export function useCreateMasterPayrollScheduleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterPayrollSchedulePayload) =>
      masterPayrollSchedulesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterPayrollScheduleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterPayrollSchedulePayload;
    }) => masterPayrollSchedulesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterPayrollScheduleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterPayrollSchedulesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
