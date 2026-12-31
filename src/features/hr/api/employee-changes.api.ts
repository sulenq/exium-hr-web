// src/features/hr/api/employee-changes.api.ts

import type {
  CreateEmployeeTransferPayload,
  EmployeeChangeQueryParams,
  EmployeeChangeRecord,
  EmployeeTransferQueryParams,
  EmployeeTransferRecord,
} from "@/features/hr/types/employee-changes.type";
import { DUMMY_CHANGE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/changes.dummy";
import { DUMMY_TRANSFER_ITEMS } from "@/shared/constants/dummy-data/hr/employees/transfers.dummy";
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

export const EMPLOYEE_CHANGES_ENDPOINT = "/api/v1/hr/employees/changes";
export const EMPLOYEE_TRANSFERS_ENDPOINT = "/api/v1/hr/employees/transfers";

const INITIAL_CHANGES: EmployeeChangeRecord[] = DUMMY_CHANGE_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    employeeId: `emp-${idx + 2}`,
    employeeName: item.employee,
    type: idx === 0 ? "promotion" : "status_change",
    typeLabel: item.type,
    detail: item.detail,
    effectiveDate: item.effectiveDate,
    status: item.status,
    colorPalette: item.colorPalette,
  }),
);

let localTransfers: EmployeeTransferRecord[] = DUMMY_TRANSFER_ITEMS.map(
  (item, idx) => {
    const isApproved = item.status === "Selesai";
    return {
      ...createClientAuditStamp("System Seed"),
      id: item.id,
      employeeId: `emp-${idx + 3}`,
      employeeName: item.employee,
      fromUnit: item.fromUnit,
      toUnit: item.toUnit,
      effectiveDate: item.effectiveDate,
      status: isApproved ? "approved" : "pending",
      approvalSummary: {
        status: isApproved ? "approved" : "pending",
        approvedCount: isApproved ? 2 : 0,
        totalSteps: 2,
        currentStepOrder: isApproved ? null : 1,
        steps: [
          {
            order: 1,
            label: "Atasan Langsung",
            approverType: "direct_manager",
            mode: "any",
            status: isApproved ? "approved" : "pending",
          },
          {
            order: 2,
            label: "HR Manager",
            approverType: "role",
            mode: "any",
            status: isApproved ? "approved" : "pending",
          },
        ],
      },
    };
  },
);

export const employeeChangesApi = {
  listChanges: async (
    params?: EmployeeChangeQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeChangeRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = INITIAL_CHANGES.filter(
        (item) => !params?.type || item.type === params.type,
      );
      return buildDummyPaginatedResponse(
        filtered,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q) ||
          item.typeLabel.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<EmployeeChangeRecord>>
    >(EMPLOYEE_CHANGES_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  listTransfers: async (
    params?: EmployeeTransferQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeTransferRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localTransfers.filter(
        (item) => !params?.status || item.status === params.status,
      );
      return buildDummyPaginatedResponse(
        filtered,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.fromUnit.toLowerCase().includes(q) ||
          item.toUnit.toLowerCase().includes(q),
      );
    }
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<EmployeeTransferRecord>>
    >(EMPLOYEE_TRANSFERS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  createTransfer: async (
    payload: CreateEmployeeTransferPayload,
    signal?: AbortSignal,
  ): Promise<EmployeeTransferRecord> => {
    if (isDummyDataEnabled()) {
      const created: EmployeeTransferRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("tr"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        fromUnit: payload.fromUnit,
        toUnit: payload.toUnit,
        effectiveDate: payload.effectiveDate,
        skNumber: payload.skNumber ?? null,
        attachmentFileId: payload.attachmentFileId ?? null,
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
      localTransfers = [created, ...localTransfers];
      return created;
    }
    const response = await apiClient.post<ApiResponse<EmployeeTransferRecord>>(
      EMPLOYEE_TRANSFERS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  decideTransfer: async (
    id: string,
    decision: "approve" | "reject",
    note?: string,
    signal?: AbortSignal,
  ): Promise<EmployeeTransferRecord> => {
    if (isDummyDataEnabled()) {
      let updated: EmployeeTransferRecord | undefined;
      localTransfers = localTransfers.map((item) => {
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
            approvedCount:
              nextStatus === "approved" ? item.approvalSummary.totalSteps : 0,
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
      if (!updated) throw new Error("Data mutasi tidak ditemukan.");
      return updated;
    }

    const response = await apiClient.post<ApiResponse<EmployeeTransferRecord>>(
      `${EMPLOYEE_TRANSFERS_ENDPOINT}/${encodeURIComponent(id)}/${decision}`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },
};

