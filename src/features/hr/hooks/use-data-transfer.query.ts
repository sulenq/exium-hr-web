// src/features/hr/hooks/use-data-transfer.query.ts

import { dataTransferService } from "@/features/hr/services/data-transfer.service";
import type { DataTransferQueryParams } from "@/features/hr/types/data-transfer.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useDataTransferEntitiesQuery() {
  return useQuery({
    queryKey: queryKeys.hr.dataTransfer.entities(),
    queryFn: ({ signal }) => dataTransferService.getEntities(signal),
  });
}

export function useDataTransferJobsQuery(params?: DataTransferQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.dataTransfer.jobs(params as Record<string, unknown>),
    queryFn: ({ signal }) => dataTransferService.listJobs(params, signal),
  });
}

export function useCreateDataExportMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { entity: string; format: "csv" | "xlsx" }) =>
      dataTransferService.createExport(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.dataTransfer.all });
    },
  });
}

