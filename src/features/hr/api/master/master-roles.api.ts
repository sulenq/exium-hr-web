// src/features/hr/api/master/master-roles.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterRolePayload,
  HrPermissionDefinition,
  MasterRole,
  MasterRoleQueryParams,
  UpdateMasterRolePayload,
} from "@/features/hr/types/master/master-roles.type";
import { DUMMY_HR_MASTER_ROLES_ITEMS } from "@/shared/constants/dummy-data/hr/master/roles.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type { ApiResponse } from "@/shared/types/common-response.type";
import {
  createClientAuditStamp,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const MASTER_ROLES_ENDPOINT = "/api/v1/hr/master/roles";
export const MASTER_PERMISSIONS_ENDPOINT = "/api/v1/hr/master/permissions";

const DUMMY_PERMISSIONS: HrPermissionDefinition[] = [
  { key: "hr.dashboard.view", module: "Dashboard", label: "Lihat Dashboard" },
  { key: "hr.employee.view", module: "Karyawan", label: "Lihat Karyawan" },
  { key: "hr.employee.manage", module: "Karyawan", label: "Kelola Karyawan" },
  { key: "hr.attendance.view", module: "Presensi", label: "Lihat Presensi" },
  {
    key: "hr.attendance.patrol.view",
    module: "Patroli",
    label: "Monitoring Patroli",
  },
  {
    key: "hr.schedule.view",
    module: "Jadwal",
    label: "Kelola Jadwal & Roster",
  },
  { key: "hr.leave.request.view", module: "Cuti", label: "Proses Cuti & Izin" },
  { key: "hr.overtime.view", module: "Lembur", label: "Proses Lembur" },
  { key: "hr.payroll.view", module: "Payroll", label: "Lihat Payroll" },
  {
    key: "hr.payroll.run",
    module: "Payroll",
    label: "Jalankan & Lock Payroll",
  },
  {
    key: "hr.master.org.view",
    module: "Master Data",
    label: "Kelola Organisasi",
  },
  {
    key: "hr.data_transfer.view",
    module: "Operasional",
    label: "Impor & Ekspor Data",
  },
  { key: "hr.audit_log.view", module: "Sistem", label: "Lihat Audit Log" },
];

const INITIAL_ROLES: MasterRole[] = DUMMY_HR_MASTER_ROLES_ITEMS.map(
  (item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    code:
      idx === 0 ? "hr_super_admin" : idx === 1 ? "payroll_officer" : "ess_user",
    name: item.name,
    description: item.scope,
    permissionKeys:
      idx === 0
        ? DUMMY_PERMISSIONS.map((p) => p.key)
        : idx === 1
          ? ["hr.dashboard.view", "hr.payroll.view", "hr.payroll.run"]
          : [],
    userCount: item.users,
    isSystemRole: idx === 0 || idx === 2,
  }),
);

const baseCrud = createMasterCrudApi<
  MasterRole,
  MasterRoleQueryParams,
  CreateMasterRolePayload,
  UpdateMasterRolePayload
>({
  endpoint: MASTER_ROLES_ENDPOINT,
  idPrefix: "role",
  initialDummyItems: INITIAL_ROLES,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q),
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    code: payload.code,
    name: payload.name,
    description: payload.description ?? "",
    permissionKeys: payload.permissionKeys,
    userCount: 0,
    isSystemRole: false,
  }),
  mapUpdateDummy: (existing, payload) => ({ ...existing, ...payload }),
});

export const masterRolesApi = {
  ...baseCrud,

  getPermissions: async (
    signal?: AbortSignal,
  ): Promise<HrPermissionDefinition[]> => {
    if (isDummyDataEnabled()) {
      return DUMMY_PERMISSIONS;
    }
    const response = await apiClient.get<ApiResponse<HrPermissionDefinition[]>>(
      MASTER_PERMISSIONS_ENDPOINT,
      { signal },
    );
    return unwrapApiData(response);
  },
};
