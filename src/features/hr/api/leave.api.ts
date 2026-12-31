// src/features/hr/api/leave.api.ts

import type {
  AdjustLeaveQuotaPayload,
  CreateLeaveRequestPayload,
  LeaveQueryParams,
  LeaveQuotaRecord,
  LeaveRequestRecord,
  LeaveSummaryStat,
} from "@/features/hr/types/leave.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { DUMMY_HR_LEAVE_STATS } from "@/shared/constants/dummy-data/hr/leave/index.dummy";
import { DUMMY_HR_LEAVE_QUOTAS_ITEMS } from "@/shared/constants/dummy-data/hr/leave/quotas.dummy";
import { DUMMY_HR_LEAVE_REQUESTS_ITEMS } from "@/shared/constants/dummy-data/hr/leave/requests.dummy";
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

export const LEAVE_SUMMARY_ENDPOINT = "/api/v1/hr/leave/summary";
export const LEAVE_REQUESTS_ENDPOINT = "/api/v1/hr/leave/requests";
export const LEAVE_QUOTAS_ENDPOINT = "/api/v1/hr/leave/quotas";
export const LEAVE_QUOTAS_GENERATE_ENDPOINT =
  "/api/v1/hr/leave/quotas/generate";

function resolveDummyEmployeeId(name: string, idx: number): string {
  const matched = DUMMY_EMPLOYEE_ITEMS.find((e) => e.name === name);
  return matched
    ? matched.id
    : DUMMY_EMPLOYEE_ITEMS[idx % DUMMY_EMPLOYEE_ITEMS.length].id;
}

let localRequests: LeaveRequestRecord[] = DUMMY_HR_LEAVE_REQUESTS_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    employeeId: resolveDummyEmployeeId(item.employee, idx),
    employeeName: item.employee,
    type: item.type,
    dateRange: item.dateRange,
    days: item.days,
    status: "pending",
    approvalSummary: {
      status: "pending",
      approvedCount: 0,
      totalSteps: 2,
      currentStepOrder: 1,
      steps: [
        {
          order: 1,
          label: "Atasan Langsung",
          approverType: "direct_manager",
          mode: "any",
          status: "pending",
        },
        {
          order: 2,
          label: "HR Manager",
          approverType: "role",
          mode: "any",
          status: "pending",
        },
      ],
    },
  }),
);

let localQuotas: LeaveQuotaRecord[] = DUMMY_HR_LEAVE_QUOTAS_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    employeeId: resolveDummyEmployeeId(item.employee, idx),
    employeeName: item.employee,
    department: item.department,
    year: 2026,
    leaveTypeName: "Cuti Tahunan",
    carriedOver: 0,
    used: item.used,
    remaining: item.remaining,
    total: item.total,
    adjustmentNote: null,
  }),
);

export const leaveApi = {
  getSummary: async (signal?: AbortSignal): Promise<LeaveSummaryStat[]> => {
    if (isDummyDataEnabled()) return [...DUMMY_HR_LEAVE_STATS];
    const response = await apiClient.get<ApiResponse<LeaveSummaryStat[]>>(
      LEAVE_SUMMARY_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },

  listRequests: async (
    params?: LeaveQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<LeaveRequestRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localRequests.filter(
        (item) => !params?.status || item.status === params.status,
      );
      return buildDummyPaginatedResponse(
        filtered,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<LeaveRequestRecord>>
    >(LEAVE_REQUESTS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createRequest: async (
    payload: CreateLeaveRequestPayload,
    signal?: AbortSignal,
  ): Promise<LeaveRequestRecord> => {
    if (isDummyDataEnabled()) {
      const created: LeaveRequestRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("leave"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        type: payload.type,
        dateRange: payload.dateRange,
        days: payload.days,
        status: "pending",
        approvalSummary: {
          status: "pending",
          approvedCount: 0,
          totalSteps: 2,
          currentStepOrder: 1,
          steps: [
            {
              order: 1,
              label: "Atasan Langsung",
              approverType: "direct_manager",
              mode: "any",
              status: "pending",
            },
            {
              order: 2,
              label: "HR Manager",
              approverType: "role",
              mode: "any",
              status: "pending",
            },
          ],
        },
      };
      localRequests = [created, ...localRequests];
      return created;
    }
    const response = await apiClient.post<ApiResponse<LeaveRequestRecord>>(
      LEAVE_REQUESTS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  decideRequest: async (
    id: string,
    decision: "approve" | "reject",
    note?: string,
    signal?: AbortSignal,
  ): Promise<LeaveRequestRecord> => {
    if (isDummyDataEnabled()) {
      let updated: LeaveRequestRecord | undefined;
      localRequests = localRequests.map((item) => {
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
      if (!updated) throw new Error("Pengajuan cuti tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<ApiResponse<LeaveRequestRecord>>(
      `${LEAVE_REQUESTS_ENDPOINT}/${encodeURIComponent(id)}/${decision}`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },

  listQuotas: async (
    params?: PaginatedParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<LeaveQuotaRecord>> => {
    if (isDummyDataEnabled()) {
      return buildDummyPaginatedResponse(
        localQuotas,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.department.toLowerCase().includes(q) ||
          item.leaveTypeName.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<LeaveQuotaRecord>>
    >(LEAVE_QUOTAS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  adjustQuota: async (
    id: string,
    payload: AdjustLeaveQuotaPayload,
    signal?: AbortSignal,
  ): Promise<LeaveQuotaRecord> => {
    if (isDummyDataEnabled()) {
      let updated: LeaveQuotaRecord | undefined;
      localQuotas = localQuotas.map((item) => {
        if (item.id !== id) return item;
        const remaining = payload.total + payload.carriedOver - payload.used;
        updated = {
          ...item,
          total: payload.total,
          carriedOver: payload.carriedOver,
          used: payload.used,
          remaining,
          adjustmentNote: payload.note,
          updatedBy: "demo-admin",
          updatedByName: "Demo Admin",
          updatedAt: new Date().toISOString(),
        };
        return updated;
      });
      if (!updated) {
        throw new Error("Data kuota cuti tidak ditemukan.");
      }
      return updated;
    }

    const response = await apiClient.patch<ApiResponse<LeaveQuotaRecord>>(
      `${LEAVE_QUOTAS_ENDPOINT}/${encodeURIComponent(id)}`,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  generateQuotas: async (
    payload: { year: number; leaveTypeId: string; branchId?: string },
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) return;
    await apiClient.post(LEAVE_QUOTAS_GENERATE_ENDPOINT, payload, { signal });
  },
};
