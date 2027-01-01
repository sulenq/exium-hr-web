// src/features/hr/hooks/use-employees.query.ts

import { employeesService } from "@/features/hr/services/employees.service";
import type {
  BulkAssignEmployeePolicyPayload,
  CreateEmployeePayload,
  CreateEmployeeSectionItemPayload,
  EmployeeQueryParams,
  UpdateEmployeePayload,
} from "@/features/hr/types/employees.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEmployeesQuery(
  params?: EmployeeQueryParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.hr.employees.list(params as Record<string, unknown>),
    queryFn: ({ signal }) => employeesService.list(params, signal),
    enabled: options?.enabled,
  });
}

export function useEmployeeDetailQuery(employeeId?: string) {
  return useQuery({
    queryKey: queryKeys.hr.employees.detail(employeeId ?? ""),
    queryFn: ({ signal }) => employeesService.detail(employeeId!, signal),
    enabled: Boolean(employeeId),
  });
}

export function useEmployeeSectionQuery(employeeId?: string, section?: string) {
  return useQuery({
    queryKey: queryKeys.hr.employees.section(employeeId ?? "", section ?? ""),
    queryFn: ({ signal }) =>
      employeesService.getSection(employeeId!, section!, signal),
    enabled: Boolean(employeeId && section),
  });
}

export function useCreateEmployeeSectionItemMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      employeeId: string;
      section: string;
      payload: CreateEmployeeSectionItemPayload;
    }) =>
      employeesService.createSectionItem(
        args.employeeId,
        args.section,
        args.payload,
      ),
    onSuccess: (_data, vars) => {
      void qc.invalidateQueries({
        queryKey: queryKeys.hr.employees.section(vars.employeeId, vars.section),
      });
    },
  });
}

export function useDeleteEmployeeSectionItemMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      employeeId: string;
      section: string;
      itemId: string;
    }) =>
      employeesService.deleteSectionItem(
        args.employeeId,
        args.section,
        args.itemId,
      ),
    onSuccess: (_data, vars) => {
      void qc.invalidateQueries({
        queryKey: queryKeys.hr.employees.section(vars.employeeId, vars.section),
      });
    },
  });
}

export function useCreateEmployeeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateEmployeePayload) =>
      employeesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}

export function useUpdateEmployeeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; payload: UpdateEmployeePayload }) =>
      employeesService.update(args.id, args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}

export function useBulkAssignEmployeePolicyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: BulkAssignEmployeePolicyPayload) =>
      employeesService.bulkAssignPolicy(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.employees.all });
    },
  });
}
