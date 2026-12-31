// src/features/hr/api/overtime.api.ts

import type {
  CreateOvertimePayload,
  OvertimeQueryParams,
  OvertimeRecord,
} from "@/features/hr/types/overtime.type";
import { DUMMY_HR_OVERTIME_ITEMS } from "@/shared/constants/dummy-data/hr/overtime/index.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  createClientAuditStamp,
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const OVERTIME_ENDPOINT = "/api/v1/hr/overtime";

let localOvertime: OvertimeRecord[] = DUMMY_HR_OVERTIME_ITEMS.map(
  (item, idx) => {
    const approved = item.status === "Disetujui";
    return {
      ...createClientAuditStamp("System Seed"),
      id: item.id,
      employeeId: `emp-${idx + 2}`,
      employeeName: item.employee,
      date: item.date,
      timeRange: item.timeRange,
      hours: item.hours,
      status: approved ? "approved" : "pending",
      approvalSummary: {
        status: approved ? "approved" : "pending",
        approvedCount: approved ? 2 : 0,
        totalSteps: 2,
        currentStepOrder: approved ? null : 1,
        steps: [
          {
            order: 1,
            label: "Atasan Langsung",
            approverType: "direct_manager",
            mode: "any",
            status: approved ? "approved" : "pending",
          },
          {
            order: 2,
            label: "HR Admin",
            approverType: "role",
            mode: "any",
            status: approved ? "approved" : "pending",
          },
        ],
      },
    };
  },
);

export const overtimeApi = {
  list: async (
    params?: OvertimeQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<OvertimeRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localOvertime.filter(
        (item) => !params?.status || item.status === params.status,
      );
      return buildDummyPaginatedResponse(filtered, params, (item, q) =>
        item.employeeName.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<OvertimeRecord>>
    >(OVERTIME_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  create: async (
    payload: CreateOvertimePayload,
    signal?: AbortSignal,
  ): Promise<OvertimeRecord> => {
    if (isDummyDataEnabled()) {
      const created: OvertimeRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("ot"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        date: payload.date,
        timeRange: payload.timeRange,
        hours: payload.hours,
        reason: payload.reason ?? null,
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
              label: "HR Admin",
              approverType: "role",
              mode: "any",
              status: "pending",
            },
          ],
        },
      };
      localOvertime = [created, ...localOvertime];
      return created;
    }
    const response = await apiClient.post<ApiResponse<OvertimeRecord>>(
      OVERTIME_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  decide: async (
    id: string,
    decision: "approve" | "reject",
    note?: string,
    signal?: AbortSignal,
  ): Promise<OvertimeRecord> => {
    if (isDummyDataEnabled()) {
      let updated: OvertimeRecord | undefined;
      localOvertime = localOvertime.map((item) => {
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
      if (!updated) throw new Error("Data lembur tidak ditemukan.");
      return updated;
    }
    const response = await apiClient.post<ApiResponse<OvertimeRecord>>(
      `${OVERTIME_ENDPOINT}/${encodeURIComponent(id)}/${decision}`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },
};

