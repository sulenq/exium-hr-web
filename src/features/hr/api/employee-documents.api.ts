// src/features/hr/api/employee-documents.api.ts

import type {
  EmployeeDocumentQueryParams,
  EmployeeDocumentRecord,
  EmployeeDocumentVersion,
  UploadEmployeeDocumentPayload,
} from "@/features/hr/types/employee-documents.type";
import { DUMMY_DOCUMENT_RECORDS } from "@/shared/constants/dummy-data/hr/employees/documents.dummy";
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

export const EMPLOYEE_DOCUMENTS_ENDPOINT = "/api/v1/hr/employees/documents";

let localDocuments: EmployeeDocumentRecord[] = DUMMY_DOCUMENT_RECORDS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    employeeId: idx === 0 ? "emp-1" : "emp-4",
    employeeName: item.employee,
    documentName: item.document,
    category: "contract",
    isMandatory: true,
    expiresAt: idx === 1 ? "2027-01-31" : null,
    expiryLabel: item.expiry,
    verificationStatus: idx === 1 ? "expiring" : "verified",
    hasPendingVersion: false,
  }),
);

export const employeeDocumentsApi = {
  list: async (
    params?: EmployeeDocumentQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeDocumentRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localDocuments.filter((item) => {
        if (params?.employeeId && item.employeeId !== params.employeeId) {
          return false;
        }
        if (params?.category && item.category !== params.category) return false;
        if (
          params?.isMandatory !== undefined &&
          item.isMandatory !== params.isMandatory
        ) {
          return false;
        }
        if (
          params?.verificationStatus &&
          item.verificationStatus !== params.verificationStatus
        ) {
          return false;
        }
        return true;
      });
      return buildDummyPaginatedResponse(
        filtered,
        params,
        (item, q) =>
          item.employeeName.toLowerCase().includes(q) ||
          item.documentName.toLowerCase().includes(q),
      );
    }

    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<EmployeeDocumentRecord>>
    >(EMPLOYEE_DOCUMENTS_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  getVersions: async (
    id: string,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentVersion[]> => {
    if (isDummyDataEnabled()) {
      return [
        {
          version: 1,
          fileId: `file-${id}-v1`,
          fileName: `${id}-v1.pdf`,
          verificationStatus: "verified",
          uploadedByName: "System Seed",
          uploadedAt: new Date().toISOString(),
          reviewedByName: "Demo Admin",
          reviewedAt: new Date().toISOString(),
        },
      ];
    }

    const response = await apiClient.get<
      ApiResponse<EmployeeDocumentVersion[]>
    >(`${EMPLOYEE_DOCUMENTS_ENDPOINT}/${encodeURIComponent(id)}/versions`, {
      signal,
    });
    return unwrapApiData(response);
  },

  upload: async (
    payload: UploadEmployeeDocumentPayload,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentRecord> => {
    if (isDummyDataEnabled()) {
      const created: EmployeeDocumentRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("edoc"),
        employeeId: payload.employeeId,
        employeeName: payload.employeeName ?? payload.employeeId,
        documentName: payload.documentName,
        category: payload.category,
        isMandatory: payload.isMandatory ?? false,
        expiresAt: payload.expiresAt ?? null,
        expiryLabel: payload.expiresAt ?? "Permanen",
        fileId: payload.fileId,
        verificationStatus: "pending_verification",
        hasPendingVersion: true,
      };
      localDocuments = [created, ...localDocuments];
      return created;
    }

    const response = await apiClient.post<ApiResponse<EmployeeDocumentRecord>>(
      EMPLOYEE_DOCUMENTS_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  verify: async (
    id: string,
    note?: string,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentRecord> => {
    if (isDummyDataEnabled()) {
      let updated: EmployeeDocumentRecord | undefined;
      localDocuments = localDocuments.map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          verificationStatus: "verified",
          hasPendingVersion: false,
          reviewedBy: "demo-admin",
          reviewedByName: "Demo Admin",
          reviewedAt: new Date().toISOString(),
          reviewNote: note ?? null,
        };
        return updated;
      });
      if (!updated) throw new Error("Dokumen tidak ditemukan.");
      return updated;
    }

    const response = await apiClient.post<ApiResponse<EmployeeDocumentRecord>>(
      `${EMPLOYEE_DOCUMENTS_ENDPOINT}/${encodeURIComponent(id)}/verify`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },

  reject: async (
    id: string,
    note: string,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentRecord> => {
    if (isDummyDataEnabled()) {
      let updated: EmployeeDocumentRecord | undefined;
      localDocuments = localDocuments.map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          verificationStatus: "rejected",
          hasPendingVersion: false,
          reviewedBy: "demo-admin",
          reviewedByName: "Demo Admin",
          reviewedAt: new Date().toISOString(),
          reviewNote: note,
        };
        return updated;
      });
      if (!updated) throw new Error("Dokumen tidak ditemukan.");
      return updated;
    }

    const response = await apiClient.post<ApiResponse<EmployeeDocumentRecord>>(
      `${EMPLOYEE_DOCUMENTS_ENDPOINT}/${encodeURIComponent(id)}/reject`,
      { note },
      { signal },
    );
    return unwrapApiData(response);
  },
};

