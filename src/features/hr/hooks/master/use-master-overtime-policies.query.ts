// src/features/hr/hooks/master/use-master-overtime-policies.query.ts

import { masterOvertimePoliciesService } from "@/features/hr/services/master/master-overtime-policies.service";
import type {
  CreateMasterOvertimePolicyPayload,
  MasterOvertimePolicyQueryParams,
  UpdateMasterOvertimePolicyPayload,
} from "@/features/hr/types/master/master-overtime-policies.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "overtime-policies";

export function useMasterOvertimePoliciesQuery(
  params?: MasterOvertimePolicyQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterOvertimePoliciesService.list(params, signal),
  });
}

export function useCreateMasterOvertimePolicyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterOvertimePolicyPayload) =>
      masterOvertimePoliciesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterOvertimePolicyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterOvertimePolicyPayload;
    }) => masterOvertimePoliciesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterOvertimePolicyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterOvertimePoliciesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
