// src/features/hr/hooks/master/use-master-departments.query.ts

import { masterDepartmentsService } from "@/features/hr/services/master/master-departments.service";
import type {
  CreateMasterDepartmentPayload,
  MasterDepartmentQueryParams,
  UpdateMasterDepartmentPayload,
} from "@/features/hr/types/master/master-departments.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "departments";

export function useMasterDepartmentsQuery(
  params?: MasterDepartmentQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterDepartmentsService.list(params, signal),
  });
}

export function useCreateMasterDepartmentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterDepartmentPayload) =>
      masterDepartmentsService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterDepartmentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterDepartmentPayload;
    }) => masterDepartmentsService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterDepartmentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterDepartmentsService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
