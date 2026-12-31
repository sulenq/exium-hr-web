// src/features/ess/hooks/use-ess.query.ts

import { essService } from "@/features/ess/services/ess.service";
import type {
  EssAttendanceQueryParams,
  EssClockPayload,
  EssPatrolCheckInPayload,
  EssScheduleQueryParams,
} from "@/features/ess/types/ess-api.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEssHomeQuery() {
  return useQuery({
    queryKey: queryKeys.ess.home(),
    queryFn: ({ signal }) => essService.getHome(signal),
  });
}

export function useEssAttendanceTodayQuery() {
  return useQuery({
    queryKey: queryKeys.ess.attendanceToday(),
    queryFn: ({ signal }) => essService.getAttendanceToday(signal),
  });
}

export function useEssAttendanceHistoryQuery(
  params?: EssAttendanceQueryParams,
) {
  return useQuery({
    queryKey: queryKeys.ess.attendanceHistory(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => essService.listAttendanceHistory(params, signal),
  });
}

export function useEssClockMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { mode: "in" | "out"; payload: EssClockPayload }) =>
      args.mode === "in"
        ? essService.clockIn(args.payload)
        : essService.clockOut(args.payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.ess.all });
    },
  });
}

export function useEssSchedulesQuery(params?: EssScheduleQueryParams) {
  return useQuery({
    queryKey: queryKeys.ess.schedules(params as Record<string, unknown>),
    queryFn: ({ signal }) => essService.getSchedules(params, signal),
  });
}

export function useEssPatrolTodayQuery() {
  return useQuery({
    queryKey: queryKeys.ess.patrolToday(),
    queryFn: ({ signal }) => essService.getPatrolToday(signal),
  });
}

export function useEssPatrolCheckInMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: EssPatrolCheckInPayload) =>
      essService.submitPatrolCheckIn(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.ess.patrolToday() });
    },
  });
}

export function useEssMandatoryDocumentsQuery() {
  return useQuery({
    queryKey: queryKeys.ess.documentsMandatory(),
    queryFn: ({ signal }) => essService.listMandatoryDocuments(signal),
  });
}

export function useEssSubmitMandatoryDocumentMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      slotId: string;
      fileId: string;
      fileName: string;
      documentNumber?: string;
    }) =>
      essService.submitMandatoryDocument(args.slotId, {
        fileId: args.fileId,
        fileName: args.fileName,
        documentNumber: args.documentNumber,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({
        queryKey: queryKeys.ess.documentsMandatory(),
      });
    },
  });
}

export function useEssPayslipsQuery(year?: number) {
  return useQuery({
    queryKey: queryKeys.ess.payslips(year),
    queryFn: ({ signal }) => essService.listPayslips(year, signal),
  });
}

export function useEssAnnouncementsQuery() {
  return useQuery({
    queryKey: queryKeys.ess.announcements(),
    queryFn: ({ signal }) => essService.listAnnouncements(signal),
  });
}

export function useEssProfileQuery() {
  return useQuery({
    queryKey: queryKeys.ess.profile(),
    queryFn: ({ signal }) => essService.getProfile(signal),
  });
}

