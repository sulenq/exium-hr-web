// src/features/hr/types/employee-submenu-items.type.ts

import type { VerificationDecision } from "@/design-system/components/feedback/verification-trigger/verification-trigger.type";
import type {
  EmployeeActivityItem,
  EmployeeAssetItem,
  EmployeeAttendanceData,
  EmployeeAttendanceDay,
  EmployeeCareerItem,
  EmployeeDocumentItem,
  EmployeeDocumentsData,
  EmployeeEducationItem,
  EmployeeEmploymentInfo,
  EmployeeFamilyMember,
  EmployeeLeaveData,
  EmployeeLeaveItem,
  EmployeeLicenseItem,
  EmployeeLoanItem,
  EmployeeOvertimeData,
  EmployeeOvertimeItem,
  EmployeePayrollData,
  EmployeePayrollHistoryItem,
  EmployeePerformanceData,
  EmployeePerformanceItem,
  EmployeeReimbursementItem,
} from "@/features/hr/types/employee-submenus.type";

export type EmploymentOverviewProps = {
  data: EmployeeEmploymentInfo;
};

export type AttendanceStatusProps = {
  status: EmployeeAttendanceDay["status"];
  label?: string;
};

export type AttendanceOverviewProps = {
  data: EmployeeAttendanceData;
};

export type AttendanceItemProps = {
  log: EmployeeAttendanceDay;
};

export type LeaveStatusProps = {
  status: EmployeeLeaveItem["status"];
};

export type LeaveOverviewProps = {
  data: EmployeeLeaveData;
};

export type LeaveItemProps = {
  employeeId: string;
  request: EmployeeLeaveItem;
  isSubmitting: boolean;
  onDecide: (decision: VerificationDecision) => Promise<void>;
};

export type OvertimeStatusProps = {
  status: EmployeeOvertimeItem["status"];
};

export type OvertimeOverviewProps = {
  data: EmployeeOvertimeData;
};

export type OvertimeItemProps = {
  employeeId: string;
  item: EmployeeOvertimeItem;
  isSubmitting: boolean;
  onDecide: (decision: VerificationDecision) => Promise<void>;
};

export type PayrollStatusProps = {
  status: EmployeePayrollHistoryItem["status"];
};

export type PayrollOverviewProps = {
  data: EmployeePayrollData;
};

export type PayrollHistoryItemProps = {
  item: EmployeePayrollHistoryItem;
};

export type DocumentStatusProps = {
  status: EmployeeDocumentItem["status"];
};

export type DocumentsOverviewProps = {
  data: EmployeeDocumentsData;
};

export type DocumentItemProps = {
  employeeId: string;
  doc: EmployeeDocumentItem;
  isSubmitting: boolean;
  onVerify: (decision: VerificationDecision) => Promise<void>;
};

export type ReimbursementStatusProps = {
  status: EmployeeReimbursementItem["status"];
};

export type ReimbursementsOverviewProps = {
  items: EmployeeReimbursementItem[];
};

export type ReimbursementItemProps = {
  employeeId: string;
  item: EmployeeReimbursementItem;
  isSubmitting: boolean;
  onDecide: (decision: VerificationDecision) => Promise<void>;
};

export type LoanStatusProps = {
  status: EmployeeLoanItem["status"];
};

export type LoansOverviewProps = {
  items: EmployeeLoanItem[];
};

export type LoanItemProps = {
  loan: EmployeeLoanItem;
  isSubmitting: boolean;
  onPayInstallment: () => Promise<void>;
};

export type PerformanceKindStatusProps = {
  kind: EmployeePerformanceItem["kind"];
};

export type PerformanceOverviewProps = {
  data: EmployeePerformanceData;
};

export type PerformanceTimelineItemProps = {
  item: EmployeePerformanceItem;
};

export type CareerTimelineItemProps = {
  item: EmployeeCareerItem;
};

export type LicenseStatusProps = {
  status: EmployeeLicenseItem["status"];
};

export type LicensesOverviewProps = {
  items: EmployeeLicenseItem[];
};

export type LicenseItemProps = {
  item: EmployeeLicenseItem;
  isDeleting: boolean;
  onDelete: () => Promise<void>;
};

export type FamilyEmergencyItemProps = {
  contact: EmployeeFamilyMember;
};

export type FamilyItemProps = {
  member: EmployeeFamilyMember;
  isDeleting: boolean;
  onDelete: () => Promise<void>;
};

export type EducationItemProps = {
  education: EmployeeEducationItem;
};

export type AssetStatusProps = {
  status: EmployeeAssetItem["status"];
};

export type AssetsOverviewProps = {
  items: EmployeeAssetItem[];
};

export type AssetItemProps = {
  asset: EmployeeAssetItem;
  isUpdating: boolean;
  onToggleStatus: () => Promise<void>;
};

export type ActivityCategoryLabelProps = {
  category: EmployeeActivityItem["category"];
};

export type ActivityTimelineItemProps = {
  item: EmployeeActivityItem;
};
