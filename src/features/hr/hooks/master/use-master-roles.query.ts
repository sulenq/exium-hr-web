// src/features/hr/hooks/master/use-master-roles.query.ts

import { masterRolesService } from "@/features/hr/services/master/master-roles.service";
import type {
  CreateMasterRolePayload,
  MasterRoleQueryParams,
  UpdateMasterRolePayload,
} from "@/features/hr/types/master/master-roles.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const RESOURCE = "roles";

export function useMasterRolesQuery(params?: MasterRoleQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.master.list(
      RESOURCE,
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => masterRolesService.list(params, signal),
  });
}

export function useMasterPermissionsQuery() {
  return useQuery({
    queryKey: queryKeys.hr.master.permissions(),
    queryFn: ({ signal }) => masterRolesService.getPermissions(signal),
  });
}

export function useCreateMasterRoleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateMasterRolePayload) =>
      masterRolesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useUpdateMasterRoleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateMasterRolePayload }) =>
      masterRolesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}

export function useDeleteMasterRoleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => masterRolesService.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: [...queryKeys.hr.master.all, RESOURCE],
      });
    },
  });
}
