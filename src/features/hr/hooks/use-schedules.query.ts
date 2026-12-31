// src/features/hr/hooks/use-schedules.query.ts

import { schedulesService } from "@/features/hr/services/schedules.service";
import type {
  CreateSchedulePayload,
  CreateShiftSwapPayload,
  RosterCellsUpsertPayload,
  RosterEmployeeMatrixParams,
  RosterQueryParams,
} from "@/features/hr/types/schedules.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import type { PaginatedParams } from "@/shared/types/common-response.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useSchedulesQuery(params?: PaginatedParams) {
  return useQuery({
    queryKey: queryKeys.hr.schedules.list(params as Record<string, unknown>),
    queryFn: ({ signal }) => schedulesService.list(params, signal),
  });
}

export function useCreateScheduleMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateSchedulePayload) =>
      schedulesService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.schedules.all });
    },
  });
}

export function useSchedulesRosterQuery(params?: RosterQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.schedules.roster(params as Record<string, unknown>),
    queryFn: ({ signal }) => schedulesService.listRoster(params, signal),
  });
}

export function useEmployeeRosterQuery(params: RosterEmployeeMatrixParams) {
  return useQuery({
    queryKey: queryKeys.hr.schedules.employeeRoster(
      params as unknown as Record<string, unknown>,
    ),
    queryFn: ({ signal }) =>
      schedulesService.listEmployeeRoster(params, signal),
  });
}

export function useUpsertRosterCellsMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: RosterCellsUpsertPayload) =>
      schedulesService.upsertRosterCells(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.schedules.all });
    },
  });
}

export function useShiftSwapsQuery(params?: PaginatedParams) {
  return useQuery({
    queryKey: queryKeys.hr.schedules.swaps(params as Record<string, unknown>),
    queryFn: ({ signal }) => schedulesService.listSwaps(params, signal),
  });
}

export function useCreateShiftSwapMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateShiftSwapPayload) =>
      schedulesService.createSwap(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.schedules.all });
    },
  });
}

export function useDecideShiftSwapMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      decision: "approve" | "reject";
      note?: string;
    }) =>
      args.decision === "approve"
        ? schedulesService.approveSwap(args.id, args.note)
        : schedulesService.rejectSwap(args.id, args.note ?? ""),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.schedules.all });
    },
  });
}
