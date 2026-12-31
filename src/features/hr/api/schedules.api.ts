// src/features/hr/api/schedules.api.ts

import type {
  CreateSchedulePayload,
  CreateShiftSwapPayload,
  RosterCellsUpsertPayload,
  RosterDaySummary,
  RosterEmployeeMatrixParams,
  RosterEmployeeRow,
  RosterQueryParams,
  ScheduleItem,
  ShiftSwapRecord,
} from "@/features/hr/types/schedules.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { DUMMY_HR_SCHEDULES_ITEMS } from "@/shared/constants/dummy-data/hr/schedules/index.dummy";
import { DUMMY_HR_SCHEDULES_ROSTER_ITEMS } from "@/shared/constants/dummy-data/hr/schedules/roster.dummy";
import { DUMMY_HR_SCHEDULES_SWAPS_ITEMS } from "@/shared/constants/dummy-data/hr/schedules/swaps.dummy";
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

export const SCHEDULES_ENDPOINT = "/api/v1/hr/schedules";
export const SCHEDULES_ROSTER_ENDPOINT = "/api/v1/hr/schedules/roster";
export const SCHEDULES_ROSTER_EMPLOYEES_ENDPOINT =
  "/api/v1/hr/schedules/roster/employees";
export const SCHEDULES_ROSTER_CELLS_ENDPOINT =
  "/api/v1/hr/schedules/roster/cells";
export const SCHEDULES_ROSTER_COPY_ENDPOINT =
  "/api/v1/hr/schedules/roster/copy-previous";
export const SCHEDULES_SWAPS_ENDPOINT = "/api/v1/hr/schedules/swaps";

let localSchedules: ScheduleItem[] = DUMMY_HR_SCHEDULES_ITEMS.map((item) => ({
  ...item,
}));

const INITIAL_ROSTER: RosterDaySummary[] = DUMMY_HR_SCHEDULES_ROSTER_ITEMS.map(
  (item) => ({ ...item }),
);

const DEFAULT_SHIFT_CYCLE = ["1", "1", "2", "2", "3", "off", "off"] as const;

// In-memory shift assignments per employeeId -> isoDate -> shiftId (null = off)
const localEmployeeShiftOverrides = new Map<
  string,
  Record<string, string | null>
>();

function getDummyShiftForEmployeeDate(
  employeeIndex: number,
  employeeId: string,
  isoDate: string,
): string | null {
  const override = localEmployeeShiftOverrides.get(employeeId);
  if (override && isoDate in override) {
    return override[isoDate];
  }
  const [y, m, d] = isoDate.split("-").map((part) => Number(part));
  const dateObj = new Date(y, (m || 1) - 1, d || 1);
  const slot = (dateObj.getDay() + employeeIndex * 2) % 7;
  const shiftCode = DEFAULT_SHIFT_CYCLE[slot];
  return shiftCode === "off" ? null : shiftCode;
}

function enumerateIsoDates(startDate: string, endDate: string): string[] {
  const dates: string[] = [];
  const [sy, sm, sd] = startDate.split("-").map((part) => Number(part));
  const [ey, em, ed] = endDate.split("-").map((part) => Number(part));
  if (!sy || !sm || !sd || !ey || !em || !ed) return dates;
  const cursor = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  let guard = 0;
  while (cursor <= end && guard < 31) {
    const yy = cursor.getFullYear();
    const mm = String(cursor.getMonth() + 1).padStart(2, "0");
    const dd = String(cursor.getDate()).padStart(2, "0");
    dates.push(`${yy}-${mm}-${dd}`);
    cursor.setDate(cursor.getDate() + 1);
    guard++;
  }
  return dates;
}

let localSwaps: ShiftSwapRecord[] = DUMMY_HR_SCHEDULES_SWAPS_ITEMS.map(
  (item, idx) => {
    const approved = item.status === "Disetujui";
    return {
      ...createClientAuditStamp("System Seed"),
      id: item.id,
      requesterId: `emp-${idx + 2}`,
      requesterName: item.requester,
      partnerId: `emp-${idx + 3}`,
      partnerName: item.partner,
      date: item.date,
      detail: item.detail,
      status: approved ? "approved" : "pending",
      approvalSummary: {
        status: approved ? "approved" : "pending",
        approvedCount: approved ? 2 : 0,
        totalSteps: 2,
        currentStepOrder: approved ? null : 1,
        steps: [
          {
            order: 1,
            label: "Rekan Pengganti",
            approverType: "user",
            approverName: item.partner,
            mode: "any",
            status: approved ? "approved" : "pending",
          },
          {
            order: 2,
            label: "Supervisor Unit",
            approverType: "direct_manager",
            mode: "any",
            status: approved ? "approved" : "pending",
          },
        ],
      },
    };
  },
);

export const schedulesApi = {
  list: async (
    params?: PaginatedParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<ScheduleItem>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(localSchedules, params, (item, q) =>
        item.name.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<ScheduleItem>>
    >(SCHEDULES_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  create: async (
    payload: CreateSchedulePayload,
    signal?: AbortSignal,
  ): Promise<ScheduleItem> => {
    if (isDummyDataEnabled()) {
      const created: ScheduleItem = {
        id: generateTempId("sched"),
        name: payload.name,
        hours: payload.hours,
        days: payload.days,
        employees: 0,
        status: "Aktif",
        colorPalette: "blue",
      };
      localSchedules = [created, ...localSchedules];
      return created;
    }
    const response = await apiClient.post<ApiResponse<ScheduleItem>>(
      SCHEDULES_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  listRoster: async (
    params?: RosterQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<RosterDaySummary>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(INITIAL_ROSTER, params, (item, q) =>
        item.dateLabel.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<RosterDaySummary>>
    >(SCHEDULES_ROSTER_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  listEmployeeRoster: async (
    params: RosterEmployeeMatrixParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<RosterEmployeeRow>> => {
    if (isDummyDataEnabled()) {
      const dates = enumerateIsoDates(params.startDate, params.endDate);
      const rows: RosterEmployeeRow[] = DUMMY_EMPLOYEE_ITEMS.map(
        (emp, empIdx) => {
          const shifts: Record<string, string | null> = {};
          for (const iso of dates) {
            shifts[iso] = getDummyShiftForEmployeeDate(empIdx, emp.id, iso);
          }
          return {
            id: emp.id,
            employeeId: emp.id,
            nip: emp.nip,
            employeeName: emp.name,
            role: emp.role,
            department: emp.department,
            branch: emp.branch,
            shifts,
          };
        },
      );
      return buildDummyPaginatedResponse(
        rows,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.nip.toLowerCase().includes(q) ||
          item.department.toLowerCase().includes(q) ||
          item.branch.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<RosterEmployeeRow>>
    >(SCHEDULES_ROSTER_EMPLOYEES_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  upsertRosterCells: async (
    payload: RosterCellsUpsertPayload,
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      for (const entry of payload.entries) {
        const current = localEmployeeShiftOverrides.get(entry.employeeId) ?? {};
        localEmployeeShiftOverrides.set(entry.employeeId, {
          ...current,
          [entry.date]: entry.shiftId,
        });
      }
      return;
    }
    await apiClient.put(SCHEDULES_ROSTER_CELLS_ENDPOINT, payload, { signal });
  },

  copyPreviousRoster: async (
    payload: {
      sourceMonth: string;
      targetMonth: string;
      clientSiteId?: string;
    },
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) return;
    await apiClient.post(SCHEDULES_ROSTER_COPY_ENDPOINT, payload, { signal });
  },

  listSwaps: async (
    params?: PaginatedParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<ShiftSwapRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localSwaps,
        params,
        (item, q) =>
          item.requesterName.toLowerCase().includes(q) ||
          item.partnerName.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<ShiftSwapRecord>>
    >(SCHEDULES_SWAPS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createSwap: async (
    payload: CreateShiftSwapPayload,
    signal?: AbortSignal,
  ): Promise<ShiftSwapRecord> => {
    if (isDummyDataEnabled()) {
      const created: ShiftSwapRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("swap"),
        requesterId: payload.requesterId,
        requesterName: payload.requesterName ?? payload.requesterId,
        partnerId: payload.partnerId,
        partnerName: payload.partnerName ?? payload.partnerId,
        date: payload.date,
        detail: payload.detail,
        status: "pending",
        approvalSummary: {
          status: "pending",
          approvedCount: 0,
          totalSteps: 2,
          currentStepOrder: 1,
          steps: [
            {
              order: 1,
              label: "Rekan Pengganti",
              approverType: "user",
              approverName: payload.partnerName ?? payload.partnerId,
              mode: "any",
              status: "pending",
            },
            {
              order: 2,
              label: "Supervisor Unit",
              approverType: "direct_manager",
              mode: "any",
              status: "pending",
            },
          ],
        },
      };
      localSwaps = [created, ...localSwaps];
      return created;
    }
    const response = await apiClient.post<ApiResponse<ShiftSwapRecord>>(
      SCHEDULES_SWAPS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  decideSwap: async (
    id: string,
    decision: "approve" | "reject",
    note?: string,
    signal?: AbortSignal,
  ): Promise<ShiftSwapRecord> => {
    if (isDummyDataEnabled()) {
      let updated: ShiftSwapRecord | undefined;
      localSwaps = localSwaps.map((item) => {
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
            approvedCount: nextStatus === "approved" ? 2 : 0,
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
      if (!updated) throw new Error("Pengajuan tukar shift tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<ApiResponse<ShiftSwapRecord>>(
      `${SCHEDULES_SWAPS_ENDPOINT}/${encodeURIComponent(id)}/${decision}`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },
};
