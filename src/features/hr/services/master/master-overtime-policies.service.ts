// src/features/hr/services/master/master-overtime-policies.service.ts

import { masterOvertimePoliciesApi } from "@/features/hr/api/master/master-overtime-policies.api";
import type {
  CreateMasterOvertimePolicyPayload,
  MasterOvertimePolicy,
  MasterOvertimePolicyQueryParams,
  UpdateMasterOvertimePolicyPayload,
} from "@/features/hr/types/master/master-overtime-policies.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterOvertimePoliciesService = {
  list: (
    params?: MasterOvertimePolicyQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterOvertimePolicy>> =>
    masterOvertimePoliciesApi.list(params, signal),
  create: (
    payload: CreateMasterOvertimePolicyPayload,
    signal?: AbortSignal,
  ): Promise<MasterOvertimePolicy> =>
    masterOvertimePoliciesApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterOvertimePolicyPayload,
    signal?: AbortSignal,
  ): Promise<MasterOvertimePolicy> =>
    masterOvertimePoliciesApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterOvertimePoliciesApi.remove(id, signal),
  bulkAssign: (
    id: string,
    payload: { employeeIds: string[]; effectiveFrom: string },
    signal?: AbortSignal,
  ): Promise<void> => masterOvertimePoliciesApi.bulkAssign(id, payload, signal),
};

