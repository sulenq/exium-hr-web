// src/features/hr/hooks/use-employee-changes.query.ts

import { employeeChangesService } from "@/features/hr/services/employee-changes.service";
import type {
  CreateEmployeeTransferPayload,
  EmployeeChangeQueryParams,
  EmployeeTransferQueryParams,
} from "@/features/hr/types/employee-changes.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEmployeeChangesQuery(params?: EmployeeChangeQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.employees.changes(params as Record<string, unknown>),
    queryFn: ({ signal }) => employeeChangesService.listChanges(params, signal),
  });
}

export function useEmployeeTransfersQuery(
  params?: EmployeeTransferQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.employees.transfers(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) =>
      employeeChangesService.listTransfers(params, signal),
  });
}

export function useCreateEmployeeTransferMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateEmployeeTransferPayload) =>
      employeeChangesService.createTransfer(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}

export function useDecideEmployeeTransferMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      decision: "approve" | "reject";
      note?: string;
    }) =>
      args.decision === "approve"
        ? employeeChangesService.approveTransfer(args.id, args.note)
        : employeeChangesService.rejectTransfer(args.id, args.note ?? ""),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}

