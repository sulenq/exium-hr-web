// src/features/hr/hooks/use-attendance.query.ts

import { attendanceService } from "@/features/hr/services/attendance.service";
import type {
  AttendanceLogQueryParams,
  AttendanceQueryParams,
  CreateAttendanceCorrectionPayload,
  ManualAttendancePayload,
  PatrolQueryParams,
} from "@/features/hr/types/attendance.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import type { PaginatedParams } from "@/shared/types/common-response.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useAttendanceSummaryQuery(params?: AttendanceQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.attendance.summary(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => attendanceService.getSummary(params, signal),
  });
}

export function useAttendanceListQuery(params?: AttendanceQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.attendance.list(params as Record<string, unknown>),
    queryFn: ({ signal }) => attendanceService.list(params, signal),
  });
}

export function useAttendanceLogsQuery(params?: AttendanceLogQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.attendance.logs(params as Record<string, unknown>),
    queryFn: ({ signal }) => attendanceService.listLogs(params, signal),
  });
}

export function useCreateManualAttendanceMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: ManualAttendancePayload) =>
      attendanceService.createManual(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.attendance.all });
    },
  });
}

export function useAttendanceCorrectionsQuery(params?: PaginatedParams) {
  return useQuery({
    queryKey: queryKeys.hr.attendance.corrections(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => attendanceService.listCorrections(params, signal),
  });
}

export function useCreateAttendanceCorrectionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateAttendanceCorrectionPayload) =>
      attendanceService.createCorrection(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.attendance.all });
    },
  });
}

export function useDecideAttendanceCorrectionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      decision: "approve" | "reject";
      note?: string;
    }) =>
      args.decision === "approve"
        ? attendanceService.approveCorrection(args.id, args.note)
        : attendanceService.rejectCorrection(args.id, args.note ?? ""),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.attendance.all });
    },
  });
}

export function usePatrolListQuery(params?: PatrolQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.attendance.patrol(params as Record<string, unknown>),
    queryFn: ({ signal }) => attendanceService.listPatrol(params, signal),
  });
}
