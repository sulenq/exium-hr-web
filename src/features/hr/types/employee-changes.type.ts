// src/features/hr/types/employee-changes.type.ts

import type {
  ApprovalStatus,
  ApprovalSummary,
} from "@/shared/types/approval.type";
import type {
  AuditFields,
  PaginatedParams,
  ReviewFields,
} from "@/shared/types/common-response.type";

export type EmployeeChangeType =
  "promotion" | "rotation" | "mutation" | "status_change" | "salary_change";

export type EmployeeChangeRecord = AuditFields & {
  id: string;
  employeeId: string;
  employeeName: string;
  type: EmployeeChangeType;
  typeLabel: string;
  detail: string;
  effectiveDate: string;
  status: string;
  colorPalette: string;
};

export type EmployeeTransferRecord = AuditFields &
  ReviewFields & {
    id: string;
    employeeId: string;
    employeeName: string;
    fromUnit: string;
    toUnit: string;
    effectiveDate: string;
    skNumber?: string | null;
    attachmentFileId?: string | null;
    status: ApprovalStatus;
    approvalSummary: ApprovalSummary;
  };

export type EmployeeChangeQueryParams = PaginatedParams & {
  type?: EmployeeChangeType;
};

export type EmployeeTransferQueryParams = PaginatedParams & {
  status?: ApprovalStatus;
};

export type CreateEmployeeTransferPayload = {
  employeeId: string;
  employeeName?: string;
  fromUnit: string;
  toUnit: string;
  effectiveDate: string;
  skNumber?: string | null;
  attachmentFileId?: string | null;
};
