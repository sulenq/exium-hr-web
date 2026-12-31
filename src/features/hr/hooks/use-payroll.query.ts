// src/features/hr/hooks/use-payroll.query.ts

import { payrollService } from "@/features/hr/services/payroll.service";
import type {
  CreatePayrollComponentPayload,
  CreatePayrollDeductionPayload,
  CreatePayrollRunPayload,
  CreatePayrollStructurePayload,
  PayrollQueryParams,
} from "@/features/hr/types/payroll.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function usePayrollComponentsQuery(params?: PayrollQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.components(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => payrollService.listComponents(params, signal),
  });
}

export function useCreatePayrollComponentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePayrollComponentPayload) =>
      payrollService.createComponent(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.payroll.all });
    },
  });
}

export function usePayrollStructuresQuery(params?: PayrollQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.structures(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => payrollService.listStructures(params, signal),
  });
}

export function useCreatePayrollStructureMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePayrollStructurePayload) =>
      payrollService.createStructure(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.payroll.all });
    },
  });
}

export function usePayrollDeductionsQuery(params?: PayrollQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.deductions(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => payrollService.listDeductions(params, signal),
  });
}

export function useCreatePayrollDeductionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePayrollDeductionPayload) =>
      payrollService.createDeduction(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.payroll.all });
    },
  });
}

export function usePayrollSummaryQuery(period?: string) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.summary(period),
    queryFn: ({ signal }) => payrollService.getSummary(period, signal),
  });
}

export function usePayrollOverviewQuery(params?: PayrollQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.history(params as Record<string, unknown>),
    queryFn: ({ signal }) => payrollService.listOverview(params, signal),
  });
}

export function usePayrollRunsQuery(params?: PayrollQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.runs(params as Record<string, unknown>),
    queryFn: ({ signal }) => payrollService.listRuns(params, signal),
  });
}

export function useCreatePayrollRunMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePayrollRunPayload) =>
      payrollService.createRun(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.payroll.all });
    },
  });
}

export function useFinalizePayrollRunMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (runId: string) => payrollService.finalizeRun(runId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.payroll.all });
    },
  });
}

export function usePayrollHistoryQuery(params?: PayrollQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.payroll.history({
      ...params,
      scope: "history",
    } as Record<string, unknown>),
    queryFn: ({ signal }) => payrollService.listHistory(params, signal),
  });
}

