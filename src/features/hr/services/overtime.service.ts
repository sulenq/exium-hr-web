// src/features/hr/services/overtime.service.ts

import { overtimeApi } from "@/features/hr/api/overtime.api";
import type {
  CreateOvertimePayload,
  OvertimeQueryParams,
} from "@/features/hr/types/overtime.type";

export const overtimeService = {
  list: (params?: OvertimeQueryParams, signal?: AbortSignal) =>
    overtimeApi.list(params, signal),
  create: (payload: CreateOvertimePayload, signal?: AbortSignal) =>
    overtimeApi.create(payload, signal),
  approve: (id: string, note?: string, signal?: AbortSignal) =>
    overtimeApi.decide(id, "approve", note, signal),
  reject: (id: string, note: string, signal?: AbortSignal) =>
    overtimeApi.decide(id, "reject", note, signal),
};

