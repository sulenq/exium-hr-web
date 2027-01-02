// src/features/hr/api/employees.api.ts

import type {
  BulkAssignEmployeePolicyPayload,
  CreateEmployeePayload,
  CreateEmployeeSectionItemPayload,
  EmployeeQueryParams,
  EmployeeRecord,
  EmployeeSectionItem,
  EmployeeSectionKey,
  EmployeeSectionResponse,
  EmployeeStatus,
  UpdateEmployeePayload,
} from "@/features/hr/types/employees.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { DUMMY_EMPLOYEE_PROFILES } from "@/shared/constants/dummy-data/hr/employees/profiles.dummy";
import { DUMMY_EMPLOYEE_SECTIONS } from "@/shared/constants/dummy-data/hr/employees/sections.dummy";
import { DUMMY_HR_MASTER_BRANCHES_ITEMS } from "@/shared/constants/dummy-data/hr/master/branches.dummy";
import { DUMMY_HR_MASTER_DEPARTMENTS_ITEMS } from "@/shared/constants/dummy-data/hr/master/departments.dummy";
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

export const EMPLOYEES_ENDPOINT = "/api/v1/hr/employees";

const STATUS_LABEL_MAP: Record<
  EmployeeStatus,
  { label: string; colorPalette: string }
> = {
  active: { label: "Aktif", colorPalette: "green" },
  on_leave: { label: "Cuti", colorPalette: "orange" },
  probation: { label: "Masa Percobaan", colorPalette: "blue" },
  inactive: { label: "Nonaktif", colorPalette: "neutral" },
};

const BRANCH_ID_BY_NAME = new Map(
  DUMMY_HR_MASTER_BRANCHES_ITEMS.map((item) => [item.name, item.id]),
);
const DEPARTMENT_ID_BY_NAME = new Map(
  DUMMY_HR_MASTER_DEPARTMENTS_ITEMS.map((item) => [item.name, item.id]),
);

let localEmployees: EmployeeRecord[] = DUMMY_EMPLOYEE_ITEMS.map((item) => {
  const status: EmployeeStatus =
    item.status === "Cuti"
      ? "on_leave"
      : item.status === "Masa Percobaan"
        ? "probation"
        : item.status === "Nonaktif"
          ? "inactive"
          : "active";
  return {
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    nip: item.nip,
    name: item.name,
    role: item.role,
    department: item.department,
    departmentId: DEPARTMENT_ID_BY_NAME.get(item.department) ?? null,
    branch: item.branch,
    branchId: BRANCH_ID_BY_NAME.get(item.branch) ?? null,
    status,
    statusLabel: item.status,
    colorPalette: item.colorPalette,
  };
});

// In-memory store for employee submenu items created/deleted in dummy mode
const localSectionItems = new Map<string, EmployeeSectionItem[]>();

function getDummySectionItems(
  employeeId: string,
  section: string,
): EmployeeSectionItem[] {
  const key = `${employeeId}:${section}`;
  const existing = localSectionItems.get(key);
  if (existing) return existing;
  const seed =
    DUMMY_EMPLOYEE_SECTIONS[section as Exclude<EmployeeSectionKey, "profile">];
  return seed ? [...seed.items] : [];
}

export const employeesApi = {
  list: async (
    params?: EmployeeQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<EmployeeRecord>> => {
    if (isDummyDataEnabled()) {
      const filtered = localEmployees.filter((item) => {
        if (params?.status && item.status !== params.status) return false;
        if (params?.statusId && item.employmentStatusId !== params.statusId) {
          return false;
        }
        if (params?.departmentId && item.departmentId !== params.departmentId) {
          return false;
        }
        if (params?.positionId && item.positionId !== params.positionId) {
          return false;
        }
        if (params?.branchId && item.branchId !== params.branchId) return false;
        if (params?.clientSiteId && item.clientSiteId !== params.clientSiteId) {
          return false;
        }
        return true;
      });

      const sortKey = params?.sortBy as keyof EmployeeRecord | undefined;
      const sorted =
        sortKey && filtered.length > 1
          ? [...filtered].sort((a, b) => {
              const av = String(a[sortKey] ?? "");
              const bv = String(b[sortKey] ?? "");
              const cmp = av.localeCompare(bv, "id", { sensitivity: "base" });
              return params?.sortDir === "desc" ? -cmp : cmp;
            })
          : filtered;

      return buildDummyPaginatedResponse(
        sorted,
        params,
        (item, q) =>
          item.name.toLowerCase().includes(q) ||
          item.nip.toLowerCase().includes(q) ||
          item.role.toLowerCase().includes(q) ||
          item.department.toLowerCase().includes(q) ||
          item.branch.toLowerCase().includes(q),
      );
    }

    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<EmployeeRecord>>
    >(EMPLOYEES_ENDPOINT, { params, signal });
    return unwrapApiData(response);
  },

  detail: async (id: string, signal?: AbortSignal): Promise<EmployeeRecord> => {
    if (isDummyDataEnabled()) {
      const found = localEmployees.find((item) => item.id === id);
      if (!found) {
        throw new Error(`Karyawan dengan ID ${id} tidak ditemukan.`);
      }
      return found;
    }

    const response = await apiClient.get<ApiResponse<EmployeeRecord>>(
      `${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}`,
      { signal },
    );
    return unwrapApiData(response);
  },

  getSection: async (
    id: string,
    section: string,
    signal?: AbortSignal,
  ): Promise<EmployeeSectionResponse> => {
    if (isDummyDataEnabled()) {
      if (section === "profile") {
        const profile =
          DUMMY_EMPLOYEE_PROFILES[id] ?? DUMMY_EMPLOYEE_PROFILES["emp-1"];
        return {
          employeeId: id,
          section,
          summary: [],
          items: [],
          profile,
          updatedAt: new Date().toISOString(),
        };
      }
      const seed =
        DUMMY_EMPLOYEE_SECTIONS[
          section as Exclude<EmployeeSectionKey, "profile">
        ];
      return {
        employeeId: id,
        section,
        summary: seed ? [...seed.summary] : [],
        items: getDummySectionItems(id, section),
        updatedAt: new Date().toISOString(),
      };
    }

    const response = await apiClient.get<ApiResponse<EmployeeSectionResponse>>(
      `${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}/sections/${encodeURIComponent(section)}`,
      { signal },
    );
    return unwrapApiData(response);
  },

  createSectionItem: async (
    id: string,
    section: string,
    payload: CreateEmployeeSectionItemPayload,
    signal?: AbortSignal,
  ): Promise<EmployeeSectionItem> => {
    if (isDummyDataEnabled()) {
      const created: EmployeeSectionItem = {
        id: generateTempId(`${section}-item`),
        title: payload.title,
        subtitle: payload.subtitle,
        badgeLabel: payload.badgeLabel,
        badgeColorPalette: payload.badgeColorPalette,
        fields: payload.fields,
      };
      const key = `${id}:${section}`;
      const current = getDummySectionItems(id, section);
      localSectionItems.set(key, [created, ...current]);
      return created;
    }

    const response = await apiClient.post<ApiResponse<EmployeeSectionItem>>(
      `${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}/sections/${encodeURIComponent(section)}`,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  deleteSectionItem: async (
    id: string,
    section: string,
    itemId: string,
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const key = `${id}:${section}`;
      const current = getDummySectionItems(id, section);
      localSectionItems.set(
        key,
        current.filter((item) => item.id !== itemId),
      );
      return;
    }

    await apiClient.delete(
      `${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}/sections/${encodeURIComponent(section)}/${encodeURIComponent(itemId)}`,
      { signal },
    );
  },

  create: async (
    payload: CreateEmployeePayload,
    signal?: AbortSignal,
  ): Promise<EmployeeRecord> => {
    if (isDummyDataEnabled()) {
      const status = payload.status ?? "active";
      const meta = STATUS_LABEL_MAP[status];
      const created: EmployeeRecord = {
        ...createClientAuditStamp(),
        id: generateTempId("emp"),
        nip: payload.nip,
        nik: payload.nik ?? null,
        name: payload.name,
        avatarUrl: payload.avatarUrl ?? null,
        role: payload.role,
        department: payload.department,
        branch: payload.branch,
        email: payload.email ?? null,
        phone: payload.phone ?? null,
        branchId: payload.branchId ?? null,
        clientSiteId: payload.clientSiteId ?? null,
        departmentId: payload.departmentId ?? null,
        positionId: payload.positionId ?? null,
        employmentStatusId: payload.employmentStatusId ?? null,
        lastEducationId: payload.lastEducationId ?? null,
        lastEducationInstitution: payload.lastEducationInstitution ?? null,
        lastEducationMajor: payload.lastEducationMajor ?? null,
        supervisorId: payload.supervisorId ?? null,
        ptkpId: payload.ptkpId ?? null,
        joinDate: payload.joinDate ?? null,
        contractEndDate: payload.contractEndDate ?? null,
        status,
        statusLabel: meta.label,
        colorPalette: meta.colorPalette,
      };
      localEmployees = [created, ...localEmployees];
      return created;
    }

    const response = await apiClient.post<ApiResponse<EmployeeRecord>>(
      EMPLOYEES_ENDPOINT,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  update: async (
    id: string,
    payload: UpdateEmployeePayload,
    signal?: AbortSignal,
  ): Promise<EmployeeRecord> => {
    if (isDummyDataEnabled()) {
      let updated: EmployeeRecord | undefined;
      localEmployees = localEmployees.map((item) => {
        if (item.id !== id) return item;
        const status = payload.status ?? item.status;
        const meta = STATUS_LABEL_MAP[status];
        updated = {
          ...item,
          ...payload,
          status,
          statusLabel: meta.label,
          colorPalette: meta.colorPalette,
          updatedBy: "demo-admin",
          updatedByName: "Demo Admin",
          updatedAt: new Date().toISOString(),
        };
        return updated;
      });
      if (!updated) {
        throw new Error(`Karyawan dengan ID ${id} tidak ditemukan.`);
      }
      return updated;
    }

    const response = await apiClient.patch<ApiResponse<EmployeeRecord>>(
      `${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}`,
      payload,
      { signal },
    );
    return unwrapApiData(response);
  },

  bulkAssignPolicy: async (
    payload: BulkAssignEmployeePolicyPayload,
    signal?: AbortSignal,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const targetSet = new Set(payload.employeeIds);
      localEmployees = localEmployees.map((item) =>
        targetSet.has(item.id)
          ? {
              ...item,
              payrollStructureId:
                payload.payrollStructureId ?? item.payrollStructureId,
              overtimePolicyId:
                payload.overtimePolicyId ?? item.overtimePolicyId,
              payrollScheduleId:
                payload.payrollScheduleId ?? item.payrollScheduleId,
              updatedAt: new Date().toISOString(),
            }
          : item,
      );
      return;
    }

    await apiClient.post(`${EMPLOYEES_ENDPOINT}/bulk-assign-policy`, payload, {
      signal,
    });
  },
};
