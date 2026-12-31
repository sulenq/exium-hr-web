// src/features/hr/services/schedules.service.ts

import { schedulesApi } from "@/features/hr/api/schedules.api";
import type {
  CreateSchedulePayload,
  CreateShiftSwapPayload,
  RosterCellsUpsertPayload,
  RosterEmployeeMatrixParams,
  RosterQueryParams,
} from "@/features/hr/types/schedules.type";
import type { PaginatedParams } from "@/shared/types/common-response.type";

export const schedulesService = {
  list: (params?: PaginatedParams, signal?: AbortSignal) =>
    schedulesApi.list(params, signal),
  create: (payload: CreateSchedulePayload, signal?: AbortSignal) =>
    schedulesApi.create(payload, signal),
  listRoster: (params?: RosterQueryParams, signal?: AbortSignal) =>
    schedulesApi.listRoster(params, signal),
  listEmployeeRoster: (
    params: RosterEmployeeMatrixParams,
    signal?: AbortSignal,
  ) => schedulesApi.listEmployeeRoster(params, signal),
  upsertRosterCells: (
    payload: RosterCellsUpsertPayload,
    signal?: AbortSignal,
  ) => schedulesApi.upsertRosterCells(payload, signal),
  copyPreviousRoster: (
    payload: {
      sourceMonth: string;
      targetMonth: string;
      clientSiteId?: string;
    },
    signal?: AbortSignal,
  ) => schedulesApi.copyPreviousRoster(payload, signal),
  listSwaps: (params?: PaginatedParams, signal?: AbortSignal) =>
    schedulesApi.listSwaps(params, signal),
  createSwap: (payload: CreateShiftSwapPayload, signal?: AbortSignal) =>
    schedulesApi.createSwap(payload, signal),
  approveSwap: (id: string, note?: string, signal?: AbortSignal) =>
    schedulesApi.decideSwap(id, "approve", note, signal),
  rejectSwap: (id: string, note: string, signal?: AbortSignal) =>
    schedulesApi.decideSwap(id, "reject", note, signal),
};
