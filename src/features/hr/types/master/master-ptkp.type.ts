// src/features/hr/types/master/master-ptkp.type.ts

import type {
  AuditFields,
  EffectivePeriod,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type PtkpTerCategory = "A" | "B" | "C";

export type MasterPtkp = AuditFields &
  EffectivePeriod & {
    id: string;
    code: string;
    label: string;
    annualAmount: number;
    terCategory: PtkpTerCategory;
  };

export type MasterPtkpQueryParams = PaginatedParams & {
  terCategory?: PtkpTerCategory;
};

export type CreateMasterPtkpPayload = {
  code: string;
  label: string;
  annualAmount: number;
  terCategory: PtkpTerCategory;
  effectiveFrom: string;
  effectiveTo?: string | null;
};

export type UpdateMasterPtkpPayload = Partial<CreateMasterPtkpPayload>;

