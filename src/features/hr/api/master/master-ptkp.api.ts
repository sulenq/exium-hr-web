// src/features/hr/api/master/master-ptkp.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterPtkpPayload,
  MasterPtkp,
  MasterPtkpQueryParams,
  UpdateMasterPtkpPayload,
} from "@/features/hr/types/master/master-ptkp.type";
import { DUMMY_HR_MASTER_PTKP_ITEMS } from "@/shared/constants/dummy-data/hr/master/ptkp.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_PTKP_ENDPOINT = "/api/v1/hr/master/ptkp";

const INITIAL_PTKP: MasterPtkp[] = DUMMY_HR_MASTER_PTKP_ITEMS.map((item) => ({
  ...createClientAuditStamp("System Seed"),
  id: item.id,
  code: item.code,
  label: item.description,
  annualAmount: item.amount,
  terCategory:
    item.code === "TK/0" || item.code === "K/0"
      ? "A"
      : item.code === "K/1" || item.code === "K/2"
        ? "B"
        : "C",
  effectiveFrom: "2024-01-01",
  effectiveTo: null,
}));

export const masterPtkpApi = createMasterCrudApi<
  MasterPtkp,
  MasterPtkpQueryParams,
  CreateMasterPtkpPayload,
  UpdateMasterPtkpPayload
>({
  endpoint: MASTER_PTKP_ENDPOINT,
  idPrefix: "ptkp",
  initialDummyItems: INITIAL_PTKP,
  searchPredicate: (item, q) =>
    item.code.toLowerCase().includes(q) || item.label.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    !params?.terCategory || item.terCategory === params.terCategory,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    label: payload.label,
    annualAmount: payload.annualAmount,
    terCategory: payload.terCategory,
    effectiveFrom: payload.effectiveFrom,
    effectiveTo: payload.effectiveTo ?? null,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

