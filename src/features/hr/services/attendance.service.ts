// src/features/hr/services/attendance.service.ts

import { attendanceApi } from "@/features/hr/api/attendance.api";
import type {
  AttendanceLogQueryParams,
  AttendanceQueryParams,
  CreateAttendanceCorrectionPayload,
  ManualAttendancePayload,
  PatrolQueryParams,
} from "@/features/hr/types/attendance.type";
import type { PaginatedParams } from "@/shared/types/common-response.type";

export const attendanceService = {
  getSummary: (params?: AttendanceQueryParams, signal?: AbortSignal) =>
    attendanceApi.getSummary(params, signal),
  list: (params?: AttendanceQueryParams, signal?: AbortSignal) =>
    attendanceApi.list(params, signal),
  listLogs: (params?: AttendanceLogQueryParams, signal?: AbortSignal) =>
    attendanceApi.listLogs(params, signal),
  createManual: (payload: ManualAttendancePayload, signal?: AbortSignal) =>
    attendanceApi.createManual(payload, signal),
  listCorrections: (params?: PaginatedParams, signal?: AbortSignal) =>
    attendanceApi.listCorrections(params, signal),
  createCorrection: (
    payload: CreateAttendanceCorrectionPayload,
    signal?: AbortSignal,
  ) => attendanceApi.createCorrection(payload, signal),
  approveCorrection: (id: string, note?: string, signal?: AbortSignal) =>
    attendanceApi.decideCorrection(id, "approve", note, signal),
  rejectCorrection: (id: string, note: string, signal?: AbortSignal) =>
    attendanceApi.decideCorrection(id, "reject", note, signal),
  listPatrol: (params?: PatrolQueryParams, signal?: AbortSignal) =>
    attendanceApi.listPatrol(params, signal),
};

