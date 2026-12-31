// src/features/hr/types/employee-documents.type.ts

import type {
  AuditFields,
  PaginatedParams,
  ReviewFields,
} from "@/shared/types/common-response.type";

export type DocumentVerificationStatus =
  "verified" | "pending_verification" | "rejected" | "expiring" | "missing";

export type EmployeeDocumentVersion = {
  version: number;
  fileId: string;
  fileName: string;
  verificationStatus: DocumentVerificationStatus;
  uploadedByName: string;
  uploadedAt: string;
  reviewedByName?: string | null;
  reviewedAt?: string | null;
  reviewNote?: string | null;
};

export type EmployeeDocumentRecord = AuditFields &
  ReviewFields & {
    id: string;
    employeeId: string;
    employeeName: string;
    documentName: string;
    category: string;
    isMandatory: boolean;
    expiresAt?: string | null;
    expiryLabel: string;
    fileId?: string | null;
    verificationStatus: DocumentVerificationStatus;
    hasPendingVersion: boolean;
  };

export type EmployeeDocumentQueryParams = PaginatedParams & {
  employeeId?: string;
  category?: string;
  isMandatory?: boolean;
  verificationStatus?: DocumentVerificationStatus;
  expiringWithinDays?: number;
};

export type UploadEmployeeDocumentPayload = {
  employeeId: string;
  employeeName?: string;
  documentName: string;
  category: string;
  isMandatory?: boolean;
  expiresAt?: string | null;
  fileId: string;
};
