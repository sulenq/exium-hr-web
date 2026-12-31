// src/features/hr/api/master/master-educations.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterEducationPayload,
  MasterEducation,
  MasterEducationQueryParams,
  UpdateMasterEducationPayload,
} from "@/features/hr/types/master/master-educations.type";
import { DUMMY_HR_MASTER_EDUCATIONS_ITEMS } from "@/shared/constants/dummy-data/hr/master/educations.dummy";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_EDUCATIONS_ENDPOINT = "/api/v1/hr/master/educations";

const INITIAL_EDUCATIONS: MasterEducation[] =
  DUMMY_HR_MASTER_EDUCATIONS_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code: item.code,
    name: item.code,
    rankOrder: idx + 1,
    description: item.description,
    isActive: true,
  }));

export const masterEducationsApi = createMasterCrudApi<
  MasterEducation,
  MasterEducationQueryParams,
  CreateMasterEducationPayload,
  UpdateMasterEducationPayload
>({
  endpoint: MASTER_EDUCATIONS_ENDPOINT,
  idPrefix: "edu",
  initialDummyItems: INITIAL_EDUCATIONS,
  searchPredicate: (item, q) =>
    item.code.toLowerCase().includes(q) ||
    item.name.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q),
  filterPredicate: (item, params) =>
    params?.isActive === undefined || item.isActive === params.isActive,
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    rankOrder: payload.rankOrder,
    description: payload.description ?? "",
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

