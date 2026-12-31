// src/features/hr/services/leave.service.ts

import { leaveApi } from "@/features/hr/api/leave.api";
import type {
  AdjustLeaveQuotaPayload,
  CreateLeaveRequestPayload,
  LeaveQueryParams,
} from "@/features/hr/types/leave.type";
import type { PaginatedParams } from "@/shared/types/common-response.type";

export const leaveService = {
  getSummary: (signal?: AbortSignal) => leaveApi.getSummary(signal),
  listRequests: (params?: LeaveQueryParams, signal?: AbortSignal) =>
    leaveApi.listRequests(params, signal),
  createRequest: (payload: CreateLeaveRequestPayload, signal?: AbortSignal) =>
    leaveApi.createRequest(payload, signal),
  approveRequest: (id: string, note?: string, signal?: AbortSignal) =>
    leaveApi.decideRequest(id, "approve", note, signal),
  rejectRequest: (id: string, note: string, signal?: AbortSignal) =>
    leaveApi.decideRequest(id, "reject", note, signal),
  listQuotas: (params?: PaginatedParams, signal?: AbortSignal) =>
    leaveApi.listQuotas(params, signal),
  adjustQuota: (
    id: string,
    payload: AdjustLeaveQuotaPayload,
    signal?: AbortSignal,
  ) => leaveApi.adjustQuota(id, payload, signal),
  generateQuotas: (
    payload: { year: number; leaveTypeId: string; branchId?: string },
    signal?: AbortSignal,
  ) => leaveApi.generateQuotas(payload, signal),
};
