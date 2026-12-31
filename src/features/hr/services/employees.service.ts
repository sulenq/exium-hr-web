// src/features/hr/services/employees.service.ts

import { employeesApi } from "@/features/hr/api/employees.api";
import type {
  BulkAssignEmployeePolicyPayload,
  CreateEmployeePayload,
  CreateEmployeeSectionItemPayload,
  EmployeeQueryParams,
  EmployeeRecord,
  EmployeeSectionItem,
  EmployeeSectionResponse,
  UpdateEmployeePayload,
} from "@/features/hr/types/employees.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const employeesService = {
  list: (
    params?: EmployeeQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeRecord>> =>
    employeesApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<EmployeeRecord> =>
    employeesApi.detail(id, signal),

  getSection: (
    id: string,
    section: string,
    signal?: AbortSignal,
  ): Promise<EmployeeSectionResponse> =>
    employeesApi.getSection(id, section, signal),

  createSectionItem: (
    id: string,
    section: string,
    payload: CreateEmployeeSectionItemPayload,
    signal?: AbortSignal,
  ): Promise<EmployeeSectionItem> =>
    employeesApi.createSectionItem(id, section, payload, signal),

  deleteSectionItem: (
    id: string,
    section: string,
    itemId: string,
    signal?: AbortSignal,
  ): Promise<void> =>
    employeesApi.deleteSectionItem(id, section, itemId, signal),

  create: (
    payload: CreateEmployeePayload,
    signal?: AbortSignal,
  ): Promise<EmployeeRecord> => employeesApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateEmployeePayload,
    signal?: AbortSignal,
  ): Promise<EmployeeRecord> => employeesApi.update(id, payload, signal),

  bulkAssignPolicy: (
    payload: BulkAssignEmployeePolicyPayload,
    signal?: AbortSignal,
  ): Promise<void> => employeesApi.bulkAssignPolicy(payload, signal),
};
