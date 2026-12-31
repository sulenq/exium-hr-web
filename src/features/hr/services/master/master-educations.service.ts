// src/features/hr/services/master/master-educations.service.ts

import { masterEducationsApi } from "@/features/hr/api/master/master-educations.api";
import type {
  CreateMasterEducationPayload,
  MasterEducation,
  MasterEducationQueryParams,
  UpdateMasterEducationPayload,
} from "@/features/hr/types/master/master-educations.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterEducationsService = {
  list: (
    params?: MasterEducationQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterEducation>> =>
    masterEducationsApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterEducation> =>
    masterEducationsApi.detail(id, signal),

  create: (
    payload: CreateMasterEducationPayload,
    signal?: AbortSignal,
  ): Promise<MasterEducation> => masterEducationsApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterEducationPayload,
    signal?: AbortSignal,
  ): Promise<MasterEducation> =>
    masterEducationsApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterEducationsApi.remove(id, signal),
};

