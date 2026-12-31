// src/features/hr/api/master/master-lookup-tables.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterLookupTablePayload,
  MasterLookupTable,
  MasterLookupTableQueryParams,
  UpdateMasterLookupTablePayload,
} from "@/features/hr/types/master/master-lookup-tables.type";
import { DUMMY_HR_MASTER_LOOKUP_TABLES_ITEMS } from "@/shared/constants/dummy-data/hr/master/lookup-tables.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_LOOKUP_TABLES_ENDPOINT = "/api/v1/hr/master/lookup-tables";

const INITIAL_TABLES: MasterLookupTable[] =
  DUMMY_HR_MASTER_LOOKUP_TABLES_ITEMS.map((item) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: item.key.startsWith("lookup_table_")
      ? item.key
      : `lookup_table_${item.key}`,
    label: item.name,
    description: null,
    matchMode: item.mode === "Range" ? "range" : "exact",
    keyColumn: { key: "threshold", label: "Batas / Kunci" },
    valueColumns: [{ key: "value", label: "Nilai" }],
    rows: [],
    rowCount: item.rows,
    effectiveFrom: "2026-01-01",
    effectiveTo: null,
  }));

export const masterLookupTablesApi = createMasterCrudApi<
  MasterLookupTable,
  MasterLookupTableQueryParams,
  CreateMasterLookupTablePayload,
  UpdateMasterLookupTablePayload
>({
  endpoint: MASTER_LOOKUP_TABLES_ENDPOINT,
  idPrefix: "lookup",
  initialDummyItems: INITIAL_TABLES,
  searchPredicate: (item, q) =>
    item.label.toLowerCase().includes(q) || item.code.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    !params?.matchMode || item.matchMode === params.matchMode,
  mapCreateDummy: (payload, id) => {
    const normalizedCode = payload.code.startsWith("lookup_table_")
      ? payload.code
      : `lookup_table_${payload.code}`;
    const rows = payload.rows ?? [];
    return {
      ...createClientAuditStamp(),
      id,
      code: normalizedCode,
      label: payload.label,
      description: payload.description ?? null,
      matchMode: payload.matchMode,
      keyColumn: payload.keyColumn ?? { key: "key", label: "Kunci" },
      valueColumns: payload.valueColumns ?? [{ key: "value", label: "Nilai" }],
      rows,
      rowCount: rows.length,
      effectiveFrom: payload.effectiveFrom,
      effectiveTo: payload.effectiveTo ?? null,
    };
  },
  mapUpdateDummy: (existing, payload) => {
    const rows = payload.rows ?? existing.rows;
    return {
      ...existing,
      ...payload,
      rows,
      rowCount: payload.rows ? rows.length : existing.rowCount,
    };
  },
});

