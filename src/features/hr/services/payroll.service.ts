// src/features/hr/services/payroll.service.ts

import { payrollApi } from "@/features/hr/api/payroll.api";
import type {
  CreatePayrollComponentPayload,
  CreatePayrollDeductionPayload,
  CreatePayrollRunPayload,
  CreatePayrollStructurePayload,
  PayrollOverridePayload,
  PayrollQueryParams,
} from "@/features/hr/types/payroll.type";

export const payrollService = {
  getVariables: (signal?: AbortSignal) => payrollApi.getVariables(signal),
  listComponents: (params?: PayrollQueryParams, signal?: AbortSignal) =>
    payrollApi.listComponents(params, signal),
  createComponent: (
    payload: CreatePayrollComponentPayload,
    signal?: AbortSignal,
  ) => payrollApi.createComponent(payload, signal),
  listStructures: (params?: PayrollQueryParams, signal?: AbortSignal) =>
    payrollApi.listStructures(params, signal),
  createStructure: (
    payload: CreatePayrollStructurePayload,
    signal?: AbortSignal,
  ) => payrollApi.createStructure(payload, signal),
  listDeductions: (params?: PayrollQueryParams, signal?: AbortSignal) =>
    payrollApi.listDeductions(params, signal),
  createDeduction: (
    payload: CreatePayrollDeductionPayload,
    signal?: AbortSignal,
  ) => payrollApi.createDeduction(payload, signal),
  getSummary: (period?: string, signal?: AbortSignal) =>
    payrollApi.getSummary(period, signal),
  listOverview: (params?: PayrollQueryParams, signal?: AbortSignal) =>
    payrollApi.listOverview(params, signal),
  listRuns: (params?: PayrollQueryParams, signal?: AbortSignal) =>
    payrollApi.listRuns(params, signal),
  createRun: (payload: CreatePayrollRunPayload, signal?: AbortSignal) =>
    payrollApi.createRun(payload, signal),
  finalizeRun: (runId: string, signal?: AbortSignal) =>
    payrollApi.finalizeRun(runId, signal),
  overrideItem: (
    runId: string,
    payload: PayrollOverridePayload,
    signal?: AbortSignal,
  ) => payrollApi.overrideItem(runId, payload, signal),
  listHistory: (params?: PayrollQueryParams, signal?: AbortSignal) =>
    payrollApi.listHistory(params, signal),
  publishPayslips: (runId: string, signal?: AbortSignal) =>
    payrollApi.publishPayslips(runId, signal),
};

