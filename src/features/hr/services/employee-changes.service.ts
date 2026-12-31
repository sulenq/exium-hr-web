// src/features/hr/services/employee-changes.service.ts

import { employeeChangesApi } from "@/features/hr/api/employee-changes.api";
import type {
  CreateEmployeeTransferPayload,
  EmployeeChangeQueryParams,
  EmployeeChangeRecord,
  EmployeeTransferQueryParams,
  EmployeeTransferRecord,
} from "@/features/hr/types/employee-changes.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const employeeChangesService = {
  listChanges: (
    params?: EmployeeChangeQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeChangeRecord>> =>
    employeeChangesApi.listChanges(params, signal),

  listTransfers: (
    params?: EmployeeTransferQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeTransferRecord>> =>
    employeeChangesApi.listTransfers(params, signal),

  createTransfer: (
    payload: CreateEmployeeTransferPayload,
    signal?: AbortSignal,
  ): Promise<EmployeeTransferRecord> =>
    employeeChangesApi.createTransfer(payload, signal),

  approveTransfer: (
    id: string,
    note?: string,
    signal?: AbortSignal,
  ): Promise<EmployeeTransferRecord> =>
    employeeChangesApi.decideTransfer(id, "approve", note, signal),

  rejectTransfer: (
    id: string,
    note: string,
    signal?: AbortSignal,
  ): Promise<EmployeeTransferRecord> =>
    employeeChangesApi.decideTransfer(id, "reject", note, signal),
};

