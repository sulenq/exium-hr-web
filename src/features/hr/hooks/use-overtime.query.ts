// src/features/hr/hooks/use-overtime.query.ts

import { overtimeService } from "@/features/hr/services/overtime.service";
import type {
  CreateOvertimePayload,
  OvertimeQueryParams,
} from "@/features/hr/types/overtime.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useOvertimeListQuery(params?: OvertimeQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.overtime.list(params as Record<string, unknown>),
    queryFn: ({ signal }) => overtimeService.list(params, signal),
  });
}

export function useCreateOvertimeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateOvertimePayload) =>
      overtimeService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.overtime.all });
    },
  });
}

export function useDecideOvertimeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      decision: "approve" | "reject";
      note?: string;
    }) =>
      args.decision === "approve"
        ? overtimeService.approve(args.id, args.note)
        : overtimeService.reject(args.id, args.note ?? ""),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.overtime.all });
    },
  });
}

