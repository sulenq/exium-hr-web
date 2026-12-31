// src/features/hr/types/master/master-overtime-policies.type.ts

import type {
  AuditFields,
  EffectivePeriod,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type OvertimeCalculationMethod = "multiplier" | "flat_rate" | "formula";

export type MasterOvertimePolicy = AuditFields &
  EffectivePeriod & {
    id: string;
    code: string;
    name: string;
    calculationMethod: OvertimeCalculationMethod;
    formulaSummary: string;
    roundingMinutes: number;
    maxDailyHours: number;
    isActive: boolean;
  };

export type MasterOvertimePolicyQueryParams = PaginatedParams & {
  isActive?: boolean;
};

export type CreateMasterOvertimePolicyPayload = {
  code: string;
  name: string;
  calculationMethod: OvertimeCalculationMethod;
  formulaSummary: string;
  roundingMinutes?: number;
  maxDailyHours?: number;
  effectiveFrom: string;
  effectiveTo?: string | null;
  isActive?: boolean;
};

export type UpdateMasterOvertimePolicyPayload =
  Partial<CreateMasterOvertimePolicyPayload>;

