// src/features/hr/api/payroll.api.ts

import type {
  CreatePayrollComponentPayload,
  CreatePayrollDeductionPayload,
  CreatePayrollRunPayload,
  CreatePayrollStructurePayload,
  PayrollComponentRecord,
  PayrollDeductionRecord,
  PayrollHistoryRecord,
  PayrollOverridePayload,
  PayrollOverviewRecord,
  PayrollQueryParams,
  PayrollRunRecord,
  PayrollStructureRecord,
  PayrollSummaryStat,
  PayrollVariableDef,
} from "@/features/hr/types/payroll.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { DUMMY_HR_PAYROLL_COMPONENTS_ITEMS } from "@/shared/constants/dummy-data/hr/payroll/components.dummy";
import { DUMMY_HR_PAYROLL_DEDUCTIONS_ITEMS } from "@/shared/constants/dummy-data/hr/payroll/deductions.dummy";
import { DUMMY_HR_PAYROLL_HISTORY_ITEMS } from "@/shared/constants/dummy-data/hr/payroll/history.dummy";
import {
  DUMMY_HR_PAYROLL_ITEMS,
  DUMMY_HR_PAYROLL_STATS,
} from "@/shared/constants/dummy-data/hr/payroll/index.dummy";
import { DUMMY_HR_PAYROLL_RUNS_ITEMS } from "@/shared/constants/dummy-data/hr/payroll/runs.dummy";
import { DUMMY_HR_PAYROLL_STRUCTURES_ITEMS } from "@/shared/constants/dummy-data/hr/payroll/structures.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  createClientAuditStamp,
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const PAYROLL_VARIABLES_ENDPOINT = "/api/v1/hr/payroll/variables";
export const PAYROLL_COMPONENTS_ENDPOINT = "/api/v1/hr/payroll/components";
export const PAYROLL_STRUCTURES_ENDPOINT = "/api/v1/hr/payroll/structures";
export const PAYROLL_DEDUCTIONS_ENDPOINT = "/api/v1/hr/payroll/deductions";
export const PAYROLL_SUMMARY_ENDPOINT = "/api/v1/hr/payroll/summary";
export const PAYROLL_OVERVIEW_ENDPOINT = "/api/v1/hr/payroll";
export const PAYROLL_RUNS_ENDPOINT = "/api/v1/hr/payroll/runs";
export const PAYROLL_HISTORY_ENDPOINT = "/api/v1/hr/payroll/history";

const DUMMY_VARIABLES: PayrollVariableDef[] = [
  {
    key: "basic_salary",
    label: "Gaji Pokok",
    description: "Gaji pokok bulanan",
    sampleValue: 6000000,
  },
  {
    key: "worked_days",
    label: "Hari Hadir",
    description: "Total hari kerja hadir",
    sampleValue: 22,
  },
  {
    key: "overtime_hours",
    label: "Jam Lembur",
    description: "Total jam lembur disetujui",
    sampleValue: 6,
  },
  {
    key: "ptkp_amount",
    label: "PTKP Tahunan",
    description: "Nilai PTKP karyawan",
    sampleValue: 54000000,
  },
];

let localComponents: PayrollComponentRecord[] =
  DUMMY_HR_PAYROLL_COMPONENTS_ITEMS.map((item) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: item.code,
    name: item.name,
    type: item.type === "Potongan" ? "deduction" : "earning",
    typeLabel: item.type,
    calculationType:
      item.calculation === "Formula"
        ? "formula"
        : item.calculation === "Harian"
          ? "daily"
          : "fixed",
    calculationLabel: item.calculation,
    isTaxable: item.type !== "Potongan",
    isBpjsBase: item.code === "basic_salary",
    isActive: true,
    colorPalette: item.colorPalette,
  }));

let localStructures: PayrollStructureRecord[] =
  DUMMY_HR_PAYROLL_STRUCTURES_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: idx === 0 ? "STR_STAFF" : "STR_SPV_MGR",
    name: item.name,
    componentsSummary: item.components,
    assignedEmployeeCount: item.employees,
    effectiveFrom: "2026-01-01",
    effectiveTo: null,
  }));

let localDeductions: PayrollDeductionRecord[] =
  DUMMY_HR_PAYROLL_DEDUCTIONS_ITEMS.map((item, idx) => {
    const matched = DUMMY_EMPLOYEE_ITEMS.find((e) => e.name === item.employee);
    return {
      ...createClientAuditStamp("System Seed"),
      id: item.id,
      employeeId: matched
        ? matched.id
        : DUMMY_EMPLOYEE_ITEMS[idx % DUMMY_EMPLOYEE_ITEMS.length].id,
      employeeName: item.employee,
      type: item.type,
      installmentLabel: item.installment,
      monthlyAmount: item.monthly,
      status: item.status,
      colorPalette: item.colorPalette,
    };
  });

let localRuns: PayrollRunRecord[] = DUMMY_HR_PAYROLL_RUNS_ITEMS.map((item) => ({
  ...createClientAuditStamp("System Seed"),
  id: item.id,
  period: item.period,
  cutoffLabel: item.cutoff,
  employees: item.employees,
  status: item.status === "Final" ? "locked" : "draft",
  statusLabel: item.status,
  colorPalette: item.colorPalette,
  totalNet: 1084500000,
  deltaFromPrevious: 23300000,
}));

const INITIAL_HISTORY: PayrollHistoryRecord[] =
  DUMMY_HR_PAYROLL_HISTORY_ITEMS.map((item) => ({ ...item }));

const INITIAL_OVERVIEW: PayrollOverviewRecord[] = DUMMY_HR_PAYROLL_ITEMS.map(
  (item) => ({
    id: item.id,
    period: item.period,
    employees: item.employees,
    totalNet: item.totalNet,
    paidAt: item.paidAt,
    status: item.status,
    colorPalette: item.colorPalette,
  }),
);

export const payrollApi = {
  getVariables: async (signal?: AbortSignal): Promise<PayrollVariableDef[]> => {
    if (isDummyDataEnabled()) return DUMMY_VARIABLES;
    const response = await apiClient.get<ApiResponse<PayrollVariableDef[]>>(
      PAYROLL_VARIABLES_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },

  listComponents: async (
    params?: PayrollQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PayrollComponentRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localComponents,
        params,
        (item, q) =>
          item.name.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PayrollComponentRecord>>
    >(PAYROLL_COMPONENTS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createComponent: async (
    payload: CreatePayrollComponentPayload,
    signal?: AbortSignal,
  ): Promise<PayrollComponentRecord> => {
    if (isDummyDataEnabled()) {
      const created: PayrollComponentRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("comp"),
        code: payload.code,
        name: payload.name,
        type: payload.type,
        typeLabel:
          payload.type === "earning"
            ? "Pendapatan"
            : payload.type === "deduction"
              ? "Potongan"
              : "Benefit",
        calculationType: payload.calculationType,
        calculationLabel:
          payload.calculationType === "formula"
            ? "Formula"
            : payload.calculationType === "daily"
              ? "Harian"
              : payload.calculationType === "percentage"
                ? "Persentase"
                : "Tetap",
        formula: payload.formula ?? null,
        isTaxable: payload.isTaxable ?? payload.type === "earning",
        isBpjsBase: payload.isBpjsBase ?? false,
        isActive: true,
        colorPalette: payload.type === "deduction" ? "red" : "green",
      };
      localComponents = [created, ...localComponents];
      return created;
    }
    const response = await apiClient.post<ApiResponse<PayrollComponentRecord>>(
      PAYROLL_COMPONENTS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  listStructures: async (
    params?: PayrollQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PayrollStructureRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localStructures,
        params,
        (item, q) =>
          item.name.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PayrollStructureRecord>>
    >(PAYROLL_STRUCTURES_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createStructure: async (
    payload: CreatePayrollStructurePayload,
    signal?: AbortSignal,
  ): Promise<PayrollStructureRecord> => {
    if (isDummyDataEnabled()) {
      const created: PayrollStructureRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("struct"),
        code: payload.code,
        name: payload.name,
        componentsSummary: payload.componentsSummary,
        assignedEmployeeCount: 0,
        effectiveFrom: payload.effectiveFrom,
        effectiveTo: null,
      };
      localStructures = [created, ...localStructures];
      return created;
    }
    const response = await apiClient.post<ApiResponse<PayrollStructureRecord>>(
      PAYROLL_STRUCTURES_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  listDeductions: async (
    params?: PayrollQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PayrollDeductionRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localDeductions,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PayrollDeductionRecord>>
    >(PAYROLL_DEDUCTIONS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createDeduction: async (
    payload: CreatePayrollDeductionPayload,
    signal?: AbortSignal,
  ): Promise<PayrollDeductionRecord> => {
    if (isDummyDataEnabled()) {
      const created: PayrollDeductionRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("ded"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        type: payload.type,
        installmentLabel: payload.installmentLabel,
        monthlyAmount: payload.monthlyAmount,
        status: "Berjalan",
        colorPalette: "blue",
      };
      localDeductions = [created, ...localDeductions];
      return created;
    }
    const response = await apiClient.post<ApiResponse<PayrollDeductionRecord>>(
      PAYROLL_DEDUCTIONS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  getSummary: async (
    period?: string,
    signal?: AbortSignal,
  ): Promise<PayrollSummaryStat[]> => {
    if (isDummyDataEnabled()) return [...DUMMY_HR_PAYROLL_STATS];
    const response = await apiClient.get<ApiResponse<PayrollSummaryStat[]>>(
      PAYROLL_SUMMARY_ENDPOINT,
      { params: period ? { period } : undefined, signal },
    );
    return unwrapApiData(response);
  },

  listOverview: async (
    params?: PayrollQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PayrollOverviewRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(INITIAL_OVERVIEW, params, (item, q) =>
        item.period.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PayrollOverviewRecord>>
    >(PAYROLL_OVERVIEW_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  listRuns: async (
    params?: PayrollQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PayrollRunRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(localRuns, params, (item, q) =>
        item.period.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PayrollRunRecord>>
    >(PAYROLL_RUNS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createRun: async (
    payload: CreatePayrollRunPayload,
    signal?: AbortSignal,
  ): Promise<PayrollRunRecord> => {
    if (isDummyDataEnabled()) {
      const created: PayrollRunRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("run"),
        period: payload.period,
        cutoffLabel: payload.cutoffLabel,
        employees: 128,
        status: "draft",
        statusLabel: "Draf",
        colorPalette: "orange",
      };
      localRuns = [created, ...localRuns];
      return created;
    }
    const response = await apiClient.post<ApiResponse<PayrollRunRecord>>(
      PAYROLL_RUNS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  finalizeRun: async (
    runId: string,
    signal?: AbortSignal,
  ): Promise<PayrollRunRecord> => {
    if (isDummyDataEnabled()) {
      let updated: PayrollRunRecord | undefined;
      localRuns = localRuns.map((r) => {
        if (r.id !== runId) return r;
        updated = {
          ...r,
          status: "locked",
          statusLabel: "Final",
          colorPalette: "green",
          updatedAt: new Date().toISOString(),
        };
        return updated;
      });
      if (!updated) throw new Error("Run payroll tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<ApiResponse<PayrollRunRecord>>(
      `${PAYROLL_RUNS_ENDPOINT}/${encodeURIComponent(runId)}/finalize`,
      {},
      { signal },
    );
    return unwrapApiData(response);
  },

  overrideItem: async (
    runId: string,
    payload: PayrollOverridePayload,
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) return;
    await apiClient.patch(
      `${PAYROLL_RUNS_ENDPOINT}/${encodeURIComponent(runId)}/items/${encodeURIComponent(payload.employeeId)}/override`,
      payload,
      { signal },
    );
  },

  listHistory: async (
    params?: PayrollQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PayrollHistoryRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(INITIAL_HISTORY, params, (item, q) =>
        item.period.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PayrollHistoryRecord>>
    >(PAYROLL_HISTORY_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  publishPayslips: async (
    runId: string,
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) return;
    await apiClient.post(
      `${PAYROLL_HISTORY_ENDPOINT}/${encodeURIComponent(runId)}/publish-payslips`,
      {},
      { signal },
    );
  },
};
