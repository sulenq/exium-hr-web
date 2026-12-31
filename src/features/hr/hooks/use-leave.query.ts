// src/features/hr/hooks/use-leave.query.ts

import { leaveService } from "@/features/hr/services/leave.service";
import type {
  AdjustLeaveQuotaPayload,
  CreateLeaveRequestPayload,
  LeaveQueryParams,
} from "@/features/hr/types/leave.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import type { PaginatedParams } from "@/shared/types/common-response.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useLeaveSummaryQuery() {
  return useQuery({
    queryKey: queryKeys.hr.leave.summary(),
    queryFn: ({ signal }) => leaveService.getSummary(signal),
  });
}

export function useLeaveRequestsQuery(params?: LeaveQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.leave.requests(params as Record<string, unknown>),
    queryFn: ({ signal }) => leaveService.listRequests(params, signal),
  });
}

export function useLeaveQuotasQuery(params?: PaginatedParams) {
  return useQuery({
    queryKey: queryKeys.hr.leave.quotas(params as Record<string, unknown>),
    queryFn: ({ signal }) => leaveService.listQuotas(params, signal),
  });
}

export function useCreateLeaveRequestMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateLeaveRequestPayload) =>
      leaveService.createRequest(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.leave.all });
    },
  });
}

export function useAdjustLeaveQuotaMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: AdjustLeaveQuotaPayload }) =>
      leaveService.adjustQuota(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.leave.all });
    },
  });
}

export function useDecideLeaveRequestMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      decision: "approve" | "reject";
      note?: string;
    }) =>
      args.decision === "approve"
        ? leaveService.approveRequest(args.id, args.note)
        : leaveService.rejectRequest(args.id, args.note ?? ""),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.leave.all });
    },
  });
}
