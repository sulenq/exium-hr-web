// src/features/hr/types/master/master-payroll-schedules.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type PayrollProrateMethod =
  "calendar_days" | "working_days" | "fixed_30";

export type MasterPayrollSchedule = AuditFields & {
  id: string;
  code: string;
  name: string;
  cutoffStartDay: number;
  cutoffEndDay: number;
  payDay: number;
  prorateMethod: PayrollProrateMethod;
  isDefault: boolean;
  isActive: boolean;
};

export type MasterPayrollScheduleQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterPayrollSchedulePayload = {
  code: string;
  name: string;
  cutoffStartDay: number;
  cutoffEndDay: number;
  payDay: number;
  prorateMethod: PayrollProrateMethod;
  isDefault?: boolean;
  isActive?: boolean;
};

export type UpdateMasterPayrollSchedulePayload =
  Partial<CreateMasterPayrollSchedulePayload>;
