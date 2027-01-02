// src/features/hr/types/employee-submenus.type.ts

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import type {
  HrEmployeeSubmenuItem,
  HrEmployeeSummary,
} from "@/features/hr/types/hr-employee-detail.type";
import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

export type EmployeeEmploymentInfo = {
  statusCode: string;
  statusLabel: string;
  tenureLabel: string;
  joinDate: string;
  contractEndDate: string | null;
  contractAlert: string | null;
  department: string;
  position: string;
  grade: string;
  branch: string;
  clientSite: string;
  supervisorName: string;
  skNumber: string;
  scheduleType: string;
  overtimePolicy: string;
  payrollStructure: string;
  payrollSchedule: string;
  ptkpCode: string;
};

export type EmployeeAttendanceDay = {
  id: string;
  dateLabel: string;
  shift: string;
  clockIn: string;
  clockOut: string;
  status: "present" | "late" | "absent" | "off";
  statusLabel: string;
  note?: string;
};

export type EmployeeAttendanceData = {
  presentDays: number;
  workDays: number;
  lateCount: number;
  absentCount: number;
  logs: EmployeeAttendanceDay[];
};

export type EmployeeLeaveItem = {
  id: string;
  type: string;
  dateRange: string;
  days: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  approvedBy?: string;
};

export type EmployeeLeaveData = {
  year: number;
  totalQuota: number;
  carriedOver: number;
  usedDays: number;
  requests: EmployeeLeaveItem[];
};

export type EmployeeOvertimeItem = {
  id: string;
  splNumber: string;
  dateLabel: string;
  timeRange: string;
  hours: number;
  reason: string;
  estimatedPay: string;
  status: "pending" | "approved" | "rejected";
};

export type EmployeeOvertimeData = {
  monthlyHours: number;
  monthlyCapHours: number;
  items: EmployeeOvertimeItem[];
};

export type EmployeePayrollLine = {
  label: string;
  amount: string;
  kind: "earning" | "deduction";
};

export type EmployeePayrollHistoryItem = {
  id: string;
  periodLabel: string;
  paidAtLabel: string;
  grossAmount: string;
  deductionAmount: string;
  netAmount: string;
  status: "paid" | "processing";
};

export type EmployeePayrollData = {
  periodLabel: string;
  paidAtLabel: string;
  netAmount: string;
  grossAmount: string;
  deductionAmount: string;
  bpjsKesehatan: string;
  bpjsKetenagakerjaan: string;
  npwp: string;
  ptkpCode: string;
  bankLabel: string;
  bankAccount: string;
  lines: EmployeePayrollLine[];
  history?: EmployeePayrollHistoryItem[];
};

export type EmployeeDocumentItem = {
  id: string;
  slotName: string;
  fileName: string;
  mimeType: string;
  sizeLabel: string;
  updatedAtLabel: string;
  updatedBy: string;
  status: "verified" | "pending_verification" | "rejected" | "missing";
  note?: string;
  isMandatory: boolean;
};

export type EmployeeDocumentsData = {
  mandatoryCompleted: number;
  mandatoryTotal: number;
  items: EmployeeDocumentItem[];
};

export type EmployeeReimbursementItem = {
  id: string;
  title: string;
  category: "Medis" | "Operasional" | "SPPD";
  dateLabel: string;
  amountLabel: string;
  receiptFile: string;
  status: "pending" | "approved" | "rejected";
};

export type EmployeeLoanItem = {
  id: string;
  title: string;
  principalLabel: string;
  monthlyLabel: string;
  paidInstallments: number;
  totalInstallments: number;
  remainingLabel: string;
  status: "active" | "paid";
};

export type EmployeePerformanceItem = {
  id: string;
  period: string;
  score: number;
  grade: string;
  evaluator: string;
  note: string;
  kind: "review" | "warning" | "appreciation";
};

export type EmployeePerformanceData = {
  latestScore: number;
  latestGrade: string;
  activeWarningCount: number;
  items: EmployeePerformanceItem[];
};

export type EmployeeCareerItem = {
  id: string;
  title: string;
  effectiveDate: string;
  unitLabel: string;
  skNumber: string;
  kind: "promotion" | "permanent" | "transfer" | "onboarding";
};

export type EmployeeLicenseItem = {
  id: string;
  name: string;
  issuer: string;
  licenseNumber: string;
  expiryLabel: string;
  status: "active" | "expiring_soon" | "expired";
};

export type EmployeeFamilyMember = {
  id: string;
  name: string;
  relation: string;
  phone?: string;
  birthDate?: string;
  occupation?: string;
  isEmergencyContact: boolean;
  isBpjsCovered: boolean;
};

export type EmployeeEducationItem = {
  id: string;
  level: string;
  institution: string;
  major: string;
  periodLabel: string;
  gpa?: string;
  city?: string;
};

export type EmployeeEducationData = {
  items: EmployeeEducationItem[];
  skills: string[];
  languages: string[];
};

export type EmployeeAssetItem = {
  id: string;
  name: string;
  assetCode: string;
  serialNumber: string;
  handedOverAt: string;
  condition: "Baik" | "Perlu Servis";
  status: "assigned" | "returned";
};

export type EmployeeActivityItem = {
  id: string;
  title: string;
  description: string;
  actor: string;
  timestampLabel: string;
  category: "document" | "approval" | "profile" | "payroll";
};

export type EmployeeSubmenuBundle = {
  employment: EmployeeEmploymentInfo;
  attendance: EmployeeAttendanceData;
  leave: EmployeeLeaveData;
  overtime: EmployeeOvertimeData;
  payroll: EmployeePayrollData;
  documents: EmployeeDocumentsData;
  reimbursements: EmployeeReimbursementItem[];
  loans: EmployeeLoanItem[];
  performance: EmployeePerformanceData;
  career: EmployeeCareerItem[];
  licenses: EmployeeLicenseItem[];
  family: EmployeeFamilyMember[];
  education: EmployeeEducationData;
  assets: EmployeeAssetItem[];
  activity: EmployeeActivityItem[];
};

export type EmployeeOnboardingFormValues = {
  // Step 1 — Required
  nip: string;
  name: string;
  nik: string;
  email: string;
  phone: string;
  employmentStatus: string;
  role: string;
  department: string;
  branch: string;
  joinDate: string;
  contractEndDate: string;
  supervisorName: string;
  // Step 2 — Optional Payroll & BPJS
  ptkpCode: string;
  npwp: string;
  payrollSchedule: string;
  bankName: string;
  bankAccountNumber: string;
  bankAccountHolder: string;
  bpjsKesehatan: string;
  bpjsKetenagakerjaan: string;
  // Step 3 — Optional Domicile & Emergency
  domicileAddress: string;
  city: string;
  postalCode: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
  // Step 4 — Optional Education & Notes
  lastEducationLevel: string;
  lastEducationInstitution: string;
  lastEducationMajor: string;
  graduationYear: string;
  notes: string;
};

export type EmployeeOnboardingModalProps = {
  modalKey: string;
  children?: ReactNode;
  isSubmitting?: boolean;
  onSubmitOnboarding: (
    values: EmployeeOnboardingFormValues,
  ) => Promise<void> | void;
};

export type SubmenuViewProps = {
  employee: HrEmployeeSummary;
};

export type EmployeeDetailEmployeeDetailSubmenuSectionProps = {
  title?: string;
  icon?: Icon;
  action?: ReactNode;
  children: ReactNode;
};

export type EmployeeDetailEmployeeDetailSubmenuMetricTileProps = {
  label: string;
  value: string;
  colorPalette?: string;
};

export type EmployeeDetailEmployeeDetailSubmenuListItemProps = {
  title: ReactNode;
  meta?: ReactNode;
  description?: ReactNode;
  right?: ReactNode;
  actions?: ReactNode;
};

export type SubmenuHistoryModalProps<T> = {
  modalKey: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  data: T[];
  columns: DataViewTableColumn<T>[];
  itemActions?: DataViewItemActionsGenerator<T>[];
  searchPlaceholder?: string;
  searchAccessor?: (row: T) => string;
  headerActions?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
};

export type SubmenuRowAction = {
  label: string;
  colorPalette?: string;
  onClick: () => void;
};

export type EmployeeDetailEmployeeDetailSubmenuPanelLayoutProps = {
  employee: HrEmployeeSummary;
  menu: HrEmployeeSubmenuItem;
  footer?: ReactNode;
  children: ReactNode;
};

export type SubmenuBaseViewProps = {
  employee: HrEmployeeSummary;
  menu: HrEmployeeSubmenuItem;
};

export type EmploymentSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeeEmploymentInfo;
};

export type AttendanceSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeeAttendanceData;
};

export type LeaveSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeeLeaveData;
};

export type OvertimeSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeeOvertimeData;
};

export type PayrollSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeePayrollData;
};

export type DocumentsSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeeDocumentsData;
};

export type ReimbursementsSubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeReimbursementItem[];
};

export type LoansSubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeLoanItem[];
};

export type PerformanceSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeePerformanceData;
};

export type CareerSubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeCareerItem[];
};

export type LicensesSubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeLicenseItem[];
};

export type FamilySubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeFamilyMember[];
};

export type EducationSubmenuViewProps = SubmenuBaseViewProps & {
  data: EmployeeEducationData;
};

export type AssetsSubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeAssetItem[];
};

export type ActivitySubmenuViewProps = SubmenuBaseViewProps & {
  items: EmployeeActivityItem[];
};

export type HrEmployeeDetailSubmenuRouterProps = {
  employee: HrEmployeeSummary;
  menu: HrEmployeeSubmenuItem;
};

export type EmployeeOnboardingSectionProps = {
  title: string;
  children: ReactNode;
};

export type EmployeeOnboardingStepFormProps = {
  modalKey: string;
  control: import("react-hook-form").Control<EmployeeOnboardingFormValues>;
  register: import("react-hook-form").UseFormRegister<EmployeeOnboardingFormValues>;
  errors: import("react-hook-form").FieldErrors<EmployeeOnboardingFormValues>;
  selectedStatus?: string;
};

export type EmployeeOnboardingFooterSurface =
  "glass" | "rimlessGlass" | "solid";

export type EmployeeOnboardingFooterProps = {
  isSmallViewport: boolean;
  isFirstStep: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  onBack: () => void;
  onNext: () => void;
  onQuickSave: () => void;
  onSubmit: () => void;
};

export type EmployeeDetailEmployeeDetailSubmenuOverviewCardProps = {
  children: ReactNode;
};

export type EmployeeDetailEmployeeDetailSubmenuOverviewHeaderProps = {
  label: ReactNode;
  right?: ReactNode;
};

export type EmployeeDetailEmployeeDetailSubmenuOverviewHeroProps = {
  value: ReactNode;
  unit?: string;
  helper?: ReactNode;
};

export type EmployeeDetailEmployeeDetailSubmenuOverviewRowProps = {
  label: ReactNode;
  value: ReactNode;
  children?: ReactNode;
};

export type EmployeeDetailSubmenuOverviewMetricItem = {
  label: string;
  value: string;
  colorPalette?: string;
};

export type EmployeeDetailEmployeeDetailSubmenuOverviewMetricsProps = {
  items: EmployeeDetailSubmenuOverviewMetricItem[];
};
