// src/features/hr/types/master/master-lookup-tables.type.ts

import type {
  AuditFields,
  EffectivePeriod,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type LookupTableMatchMode = "range" | "exact";

export type LookupTableColumnDef = {
  key: string;
  label: string;
  suffix?: string;
};

export type LookupTableRow = {
  key: string | number;
  values: Record<string, number>;
};

export type MasterLookupTable = AuditFields &
  EffectivePeriod & {
    id: string;
    code: string;
    label: string;
    description?: string | null;
    matchMode: LookupTableMatchMode;
    keyColumn: LookupTableColumnDef;
    valueColumns: LookupTableColumnDef[];
    rows: LookupTableRow[];
    rowCount: number;
  };

export type MasterLookupTableQueryParams = PaginatedParams & {
  matchMode?: LookupTableMatchMode;
};

export type CreateMasterLookupTablePayload = {
  code: string;
  label: string;
  description?: string | null;
  matchMode: LookupTableMatchMode;
  keyColumn?: LookupTableColumnDef;
  valueColumns?: LookupTableColumnDef[];
  rows?: LookupTableRow[];
  effectiveFrom: string;
  effectiveTo?: string | null;
};

export type UpdateMasterLookupTablePayload =
  Partial<CreateMasterLookupTablePayload>;

