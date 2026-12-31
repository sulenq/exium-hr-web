// src/features/ess/services/ess.service.ts

import { essApi } from "@/features/ess/api/ess.api";
import type {
  EssAttendanceQueryParams,
  EssClockPayload,
  EssPatrolCheckInPayload,
  EssScheduleQueryParams,
} from "@/features/ess/types/ess-api.type";

export const essService = {
  getHome: (signal?: AbortSignal) => essApi.getHome(signal),
  getAttendanceToday: (signal?: AbortSignal) =>
    essApi.getAttendanceToday(signal),
  listAttendanceHistory: (
    params?: EssAttendanceQueryParams,
    signal?: AbortSignal,
  ) => essApi.listAttendanceHistory(params, signal),
  clockIn: (payload: EssClockPayload, signal?: AbortSignal) =>
    essApi.clockIn(payload, signal),
  clockOut: (payload: EssClockPayload, signal?: AbortSignal) =>
    essApi.clockOut(payload, signal),
  getSchedules: (params?: EssScheduleQueryParams, signal?: AbortSignal) =>
    essApi.getSchedules(params, signal),
  getPatrolToday: (signal?: AbortSignal) => essApi.getPatrolToday(signal),
  submitPatrolCheckIn: (
    payload: EssPatrolCheckInPayload,
    signal?: AbortSignal,
  ) => essApi.submitPatrolCheckIn(payload, signal),
  syncPatrolQueue: (events: EssPatrolCheckInPayload[], signal?: AbortSignal) =>
    essApi.syncPatrolQueue(events, signal),
  listMandatoryDocuments: (signal?: AbortSignal) =>
    essApi.listMandatoryDocuments(signal),
  submitMandatoryDocument: (
    slotId: string,
    payload: { fileId: string; fileName: string; documentNumber?: string },
    signal?: AbortSignal,
  ) => essApi.submitMandatoryDocument(slotId, payload, signal),
  listPersonalDocuments: (signal?: AbortSignal) =>
    essApi.listPersonalDocuments(signal),
  listPayslips: (year?: number, signal?: AbortSignal) =>
    essApi.listPayslips(year, signal),
  listAnnouncements: (signal?: AbortSignal) => essApi.listAnnouncements(signal),
  getProfile: (signal?: AbortSignal) => essApi.getProfile(signal),
};
