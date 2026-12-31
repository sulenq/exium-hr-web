// src/features/hr/hooks/master/use-master-lookup-tables.query.ts

import { masterLookupTablesService } from "@/features/hr/services/master/master-lookup-tables.service";
import type {
  CreateMasterLookupTablePayload,
  MasterLookupTableQueryParams,
  UpdateMasterLookupTablePayload,
} from "@/features/hr/types/master/master-lookup-tables.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "lookup-tables";

export function useMasterLookupTablesQuery(
  params?: MasterLookupTableQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterLookupTablesService.list(params, signal),
  });
}

export function useCreateMasterLookupTableMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterLookupTablePayload) =>
      masterLookupTablesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterLookupTableMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      payload: UpdateMasterLookupTablePayload;
    }) => masterLookupTablesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterLookupTableMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterLookupTablesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
