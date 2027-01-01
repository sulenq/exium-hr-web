// src/features/hr/types/payroll.type.ts

import type { StatSummaryVisual } from "@/features/shared/types/stat-card.type";
import type {
  AuditFields,
  EffectivePeriod,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type PayrollComponentType = "earning" | "deduction" | "benefit";
export type PayrollCalculationType =
  "fixed" | "percentage" | "formula" | "daily";

export type PayrollVariableDef = {
  key: string;
  label: string;
  description: string;
  sampleValue: number;
};

export type PayrollComponentRecord = AuditFields & {
  id: string;
  code: string;
  name: string;
  type: PayrollComponentType;
  typeLabel: string;
  calculationType: PayrollCalculationType;
  calculationLabel: string;
  formula?: string | null;
  isTaxable: boolean;
  isBpjsBase: boolean;
  isActive: boolean;
  colorPalette: string;
};

export type PayrollStructureRecord = AuditFields &
  EffectivePeriod & {
    id: string;
    code: string;
    name: string;
    componentsSummary: string;
    assignedEmployeeCount: number;
  };

export type PayrollDeductionRecord = AuditFields & {
  id: string;
  employeeId: string;
  employeeName: string;
  type: string;
  installmentLabel: string;
  monthlyAmount: number;
  status: string;
  colorPalette: string;
};

export type PayrollSummaryStat = StatSummaryVisual & {
  label: string;
  value: string;
  helper: string;
};

export type PayrollOverviewRecord = {
  id: string;
  period: string;
  employees: number;
  totalNet: number;
  paidAt: string;
  status: string;
  colorPalette: string;
};

export type PayrollRunRecord = AuditFields & {
  id: string;
  period: string;
  cutoffLabel: string;
  employees: number;
  status: "draft" | "locked" | "paid";
  statusLabel: string;
  colorPalette: string;
  totalNet?: number;
  deltaFromPrevious?: number;
};

export type PayrollHistoryRecord = {
  id: string;
  period: string;
  slips: number;
  paidAt: string;
  totalNet: number;
  status: string;
  colorPalette: string;
};

export type CreatePayrollComponentPayload = {
  code: string;
  name: string;
  type: PayrollComponentType;
  calculationType: PayrollCalculationType;
  formula?: string | null;
  isTaxable?: boolean;
  isBpjsBase?: boolean;
};

export type CreatePayrollStructurePayload = {
  code: string;
  name: string;
  componentsSummary: string;
  effectiveFrom: string;
};

export type CreatePayrollDeductionPayload = {
  employeeId: string;
  employeeName?: string;
  type: string;
  installmentLabel: string;
  monthlyAmount: number;
};

export type CreatePayrollRunPayload = {
  period: string;
  cutoffLabel: string;
};

export type PayrollOverridePayload = {
  employeeId: string;
  componentCode: string;
  amount: number;
  reason: string;
};

export type PayrollQueryParams = PaginatedParams & {
  period?: string;
  status?: string;
};
