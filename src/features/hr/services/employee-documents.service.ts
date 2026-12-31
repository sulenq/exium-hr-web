// src/features/hr/services/employee-documents.service.ts

import { employeeDocumentsApi } from "@/features/hr/api/employee-documents.api";
import type {
  EmployeeDocumentQueryParams,
  EmployeeDocumentRecord,
  EmployeeDocumentVersion,
  UploadEmployeeDocumentPayload,
} from "@/features/hr/types/employee-documents.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const employeeDocumentsService = {
  list: (
    params?: EmployeeDocumentQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeDocumentRecord>> =>
    employeeDocumentsApi.list(params, signal),

  getVersions: (
    id: string,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentVersion[]> =>
    employeeDocumentsApi.getVersions(id, signal),

  upload: (
    payload: UploadEmployeeDocumentPayload,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentRecord> =>
    employeeDocumentsApi.upload(payload, signal),

  verify: (
    id: string,
    note?: string,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentRecord> =>
    employeeDocumentsApi.verify(id, note, signal),

  reject: (
    id: string,
    note: string,
    signal?: AbortSignal,
  ): Promise<EmployeeDocumentRecord> =>
    employeeDocumentsApi.reject(id, note, signal),
};

