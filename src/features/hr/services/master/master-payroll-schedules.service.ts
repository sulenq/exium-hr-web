// src/features/hr/services/master/master-payroll-schedules.service.ts

import { masterPayrollSchedulesApi } from "@/features/hr/api/master/master-payroll-schedules.api";
import type {
  CreateMasterPayrollSchedulePayload,
  MasterPayrollSchedule,
  MasterPayrollScheduleQueryParams,
  UpdateMasterPayrollSchedulePayload,
} from "@/features/hr/types/master/master-payroll-schedules.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterPayrollSchedulesService = {
  list: (
    params?: MasterPayrollScheduleQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterPayrollSchedule>> =>
    masterPayrollSchedulesApi.list(params, signal),
  create: (
    payload: CreateMasterPayrollSchedulePayload,
    signal?: AbortSignal,
  ): Promise<MasterPayrollSchedule> =>
    masterPayrollSchedulesApi.create(payload, signal),
  update: (
    id: string,
    payload: UpdateMasterPayrollSchedulePayload,
    signal?: AbortSignal,
  ): Promise<MasterPayrollSchedule> =>
    masterPayrollSchedulesApi.update(id, payload, signal),
  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterPayrollSchedulesApi.remove(id, signal),
};

