// src/features/hr/hooks/use-employee-documents.query.ts

import { employeeDocumentsService } from "@/features/hr/services/employee-documents.service";
import type {
  EmployeeDocumentQueryParams,
  UploadEmployeeDocumentPayload,
} from "@/features/hr/types/employee-documents.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEmployeeDocumentsQuery(
  params?: EmployeeDocumentQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.employees.documents(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => employeeDocumentsService.list(params, signal),
  });
}

export function useUploadEmployeeDocumentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: UploadEmployeeDocumentPayload) =>
      employeeDocumentsService.upload(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}

export function useVerifyEmployeeDocumentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      decision: "verify" | "reject";
      note?: string;
    }) =>
      args.decision === "verify"
        ? employeeDocumentsService.verify(args.id, args.note)
        : employeeDocumentsService.reject(args.id, args.note ?? ""),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}

