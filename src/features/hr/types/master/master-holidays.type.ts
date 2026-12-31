// src/features/hr/types/master/master-holidays.type.ts

import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type HolidayType = "national" | "joint_leave" | "company";

export type MasterHoliday = AuditFields & {
  id: string;
  name: string;
  date: string;
  type: HolidayType;
  deductsAnnualLeave: boolean;
  notes?: string | null;
};

export type MasterHolidayQueryParams = PaginatedParams & {
  year?: number;
  type?: HolidayType;
};

export type CreateMasterHolidayPayload = {
  name: string;
  date: string;
  type: HolidayType;
  deductsAnnualLeave?: boolean;
  notes?: string | null;
};

export type UpdateMasterHolidayPayload = Partial<CreateMasterHolidayPayload>;

