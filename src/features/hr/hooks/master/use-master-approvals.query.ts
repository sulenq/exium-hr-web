// src/features/hr/hooks/master/use-master-approvals.query.ts

import { masterApprovalsService } from "@/features/hr/services/master/master-approvals.service";
import type {
  CreateMasterApprovalWorkflowPayload,
  MasterApprovalWorkflowQueryParams,
  UpdateMasterApprovalWorkflowPayload,
} from "@/features/hr/types/master/master-approvals.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "approvals";

export function useMasterApprovalsQuery(
  params?: MasterApprovalWorkflowQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterApprovalsService.list(params, signal),
  });
}

export function useCreateMasterApprovalMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterApprovalWorkflowPayload) =>
      masterApprovalsService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterApprovalMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterApprovalWorkflowPayload;
    }) => masterApprovalsService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterApprovalMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterApprovalsService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
