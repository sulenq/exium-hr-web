// src/features/hr/api/attendance.api.ts

import type {
  AttendanceCorrectionRecord,
  AttendanceLogQueryParams,
  AttendanceLogRecord,
  AttendanceQueryParams,
  AttendanceRecord,
  AttendanceSummaryStat,
  CreateAttendanceCorrectionPayload,
  ManualAttendancePayload,
  PatrolQueryParams,
  PatrolSessionRecord,
} from "@/features/hr/types/attendance.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { DUMMY_HR_ATTENDANCE_CORRECTIONS_ITEMS } from "@/shared/constants/dummy-data/hr/attendance/corrections.dummy";
import {
  DUMMY_HR_ATTENDANCE_ITEMS,
  DUMMY_HR_ATTENDANCE_STATS,
} from "@/shared/constants/dummy-data/hr/attendance/index.dummy";
import { DUMMY_HR_ATTENDANCE_LOGS_ITEMS } from "@/shared/constants/dummy-data/hr/attendance/logs.dummy";
import { DUMMY_HR_ATTENDANCE_PATROL_ITEMS } from "@/shared/constants/dummy-data/hr/attendance/patrol.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedParams,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  createClientAuditStamp,
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const ATTENDANCE_ENDPOINT = "/api/v1/hr/attendance";
export const ATTENDANCE_SUMMARY_ENDPOINT = "/api/v1/hr/attendance/summary";
export const ATTENDANCE_LOGS_ENDPOINT = "/api/v1/hr/attendance/logs";
export const ATTENDANCE_MANUAL_ENDPOINT = "/api/v1/hr/attendance/manual";
export const ATTENDANCE_CORRECTIONS_ENDPOINT =
  "/api/v1/hr/attendance/corrections";
export const ATTENDANCE_PATROL_ENDPOINT = "/api/v1/hr/attendance/patrol";

function resolveDummyEmployeeId(name: string, idx: number): string {
  const matched = DUMMY_EMPLOYEE_ITEMS.find((e) => e.name === name);
  return matched
    ? matched.id
    : DUMMY_EMPLOYEE_ITEMS[idx % DUMMY_EMPLOYEE_ITEMS.length].id;
}

const INITIAL_ATTENDANCE: AttendanceRecord[] = DUMMY_HR_ATTENDANCE_ITEMS.map(
  (item, idx) => ({
    id: item.id,
    employeeId: resolveDummyEmployeeId(item.employee, idx),
    employeeName: item.employee,
    shiftName: item.shift,
    clockIn: item.clockIn,
    clockOut: item.clockOut,
    branchName: item.branch,
    status: item.status,
    colorPalette: item.colorPalette,
  }),
);

let localLogs: AttendanceLogRecord[] = DUMMY_HR_ATTENDANCE_LOGS_ITEMS.map(
  (item, idx) => ({
    id: item.id,
    employeeId: resolveDummyEmployeeId(item.employee, idx),
    employeeName: item.employee,
    date: item.date,
    clockIn: item.clockIn,
    clockOut: item.clockOut,
    duration: item.duration,
    source: "ess_gps",
    status: item.status,
    colorPalette: item.colorPalette,
  }),
);

let localCorrections: AttendanceCorrectionRecord[] =
  DUMMY_HR_ATTENDANCE_CORRECTIONS_ITEMS.map((item, idx) => {
    const approved = item.status === "Disetujui";
    return {
      ...createClientAuditStamp("System Seed"),
      id: item.id,
      employeeId: resolveDummyEmployeeId(item.employee, idx),
      employeeName: item.employee,
      date: item.date,
      type: item.type,
      detail: item.detail,
      status: approved ? "approved" : "pending",
      approvalSummary: {
        status: approved ? "approved" : "pending",
        approvedCount: approved ? 1 : 0,
        totalSteps: 1,
        currentStepOrder: approved ? null : 1,
        steps: [
          {
            order: 1,
            label: "Atasan Langsung / HR",
            approverType: "direct_manager",
            mode: "any",
            status: approved ? "approved" : "pending",
          },
        ],
      },
    };
  });

const INITIAL_PATROL: PatrolSessionRecord[] =
  DUMMY_HR_ATTENDANCE_PATROL_ITEMS.map((item, idx) => ({
    id: item.id,
    guardId: `guard-${idx + 1}`,
    guardName: item.guard,
    siteName: item.site,
    routeLabel: item.checkpoint,
    progress: item.progress,
    syncStatus: item.sync,
    colorPalette: item.colorPalette,
    checkpoints: [
      { order: 1, name: "Pos 1", scannedAt: "22:05", synced: true },
      { order: 2, name: "Pos 2", scannedAt: "22:32", synced: true },
      {
        order: 3,
        name: "Pos 3",
        scannedAt: idx === 1 ? "23:01" : null,
        synced: idx === 1,
      },
    ],
  }));

export const attendanceApi = {
  getSummary: async (
    params?: AttendanceQueryParams,
    signal?: AbortSignal,
  ): Promise<AttendanceSummaryStat[]> => {
    if (isDummyDataEnabled()) {
      return [...DUMMY_HR_ATTENDANCE_STATS];
    }
    const response = await apiClient.get<ApiResponse<AttendanceSummaryStat[]>>(
      ATTENDANCE_SUMMARY_ENDPOINT,
      { params, signal },
    );
    return unwrapApiData(response);
  },

  list: async (
    params?: AttendanceQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<AttendanceRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        INITIAL_ATTENDANCE,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.branchName.toLowerCase().includes(q) ||
          item.shiftName.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<AttendanceRecord>>
    >(ATTENDANCE_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  listLogs: async (
    params?: AttendanceLogQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<AttendanceLogRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localLogs.filter((item) => {
        if (params?.employeeId && item.employeeId !== params.employeeId) {
          return false;
        }
        if (params?.source && item.source !== params.source) return false;
        return true;
      });
      return buildDummyPaginatedResponse(filtered, params, (item, q) =>
        item.employeeName.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<AttendanceLogRecord>>
    >(ATTENDANCE_LOGS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createManual: async (
    payload: ManualAttendancePayload,
    signal?: AbortSignal,
  ): Promise<AttendanceLogRecord> => {
    if (isDummyDataEnabled()) {
      const created: AttendanceLogRecord = {
        id: generateTempId("att-log"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        date: payload.date,
        clockIn: payload.clockIn,
        clockOut: payload.clockOut,
        duration: "-",
        source: "manual",
        status: "Manual HR",
        colorPalette: "blue",
      };
      localLogs = [created, ...localLogs];
      return created;
    }
    const response = await apiClient.post<ApiResponse<AttendanceLogRecord>>(
      ATTENDANCE_MANUAL_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  listCorrections: async (
    params?: PaginatedParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<AttendanceCorrectionRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localCorrections,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<AttendanceCorrectionRecord>>
    >(ATTENDANCE_CORRECTIONS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createCorrection: async (
    payload: CreateAttendanceCorrectionPayload,
    signal?: AbortSignal,
  ): Promise<AttendanceCorrectionRecord> => {
    if (isDummyDataEnabled()) {
      const created: AttendanceCorrectionRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("att-corr"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        date: payload.date,
        type: payload.type,
        detail: payload.detail,
        status: "pending",
        approvalSummary: {
          status: "pending",
          approvedCount: 0,
          totalSteps: 1,
          currentStepOrder: 1,
          steps: [
            {
              order: 1,
              label: "Atasan Langsung / HR",
              approverType: "direct_manager",
              mode: "any",
              status: "pending",
            },
          ],
        },
      };
      localCorrections = [created, ...localCorrections];
      return created;
    }
    const response = await apiClient.post<
      ApiResponse<AttendanceCorrectionRecord>
    >(ATTENDANCE_CORRECTIONS_ENDPOINT, payload, { signal });
    return unwrapApiData(response);
  },

  decideCorrection: async (
    id: string,
    decision: "approve" | "reject",
    note?: string,
    signal?: AbortSignal,
  ): Promise<AttendanceCorrectionRecord> => {
    if (isDummyDataEnabled()) {
      let updated: AttendanceCorrectionRecord | undefined;
      localCorrections = localCorrections.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = decision === "approve" ? "approved" : "rejected";
        updated = {
          ...item,
          status: nextStatus,
          reviewedBy: "demo-admin",
          reviewedByName: "Demo Admin",
          reviewedAt: new Date().toISOString(),
          reviewNote: note ?? null,
          approvalSummary: {
            ...item.approvalSummary,
            status: nextStatus,
            approvedCount: nextStatus === "approved" ? 1 : 0,
            steps: item.approvalSummary.steps.map((s) => ({
              ...s,
              status: nextStatus,
              actedByName: "Demo Admin",
              actedAt: new Date().toISOString(),
              note: note ?? null,
            })),
          },
        };
        return updated;
      });
      if (!updated) throw new Error("Koreksi tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<
      ApiResponse<AttendanceCorrectionRecord>
    >(
      `${ATTENDANCE_CORRECTIONS_ENDPOINT}/${encodeURIComponent(id)}/${decision}`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },

  listPatrol: async (
    params?: PatrolQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<PatrolSessionRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        INITIAL_PATROL,
        params,
        (item, q) =>
          item.guardName.toLowerCase().includes(q) ||
          item.siteName.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<PatrolSessionRecord>>
    >(ATTENDANCE_PATROL_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },
};
