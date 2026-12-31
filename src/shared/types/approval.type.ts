// src/shared/types/approval.type.ts

export type ApprovalModuleKey =
  | "leave"
  | "overtime"
  | "shift_swap"
  | "attendance_correction"
  | "employee_document"
  | "employee_transfer";

export type ApprovalApproverType =
  "direct_manager" | "department_head" | "user" | "position" | "role";

export type ApprovalStepMode = "any" | "all";

export type ApprovalStatus =
  "pending" | "in_progress" | "approved" | "rejected" | "cancelled";

export type ApprovalStep = {
  order: number;
  label: string;
  approverType: ApprovalApproverType;
  approverName?: string;
  mode: ApprovalStepMode;
  status: "pending" | "approved" | "rejected" | "skipped";
  actedByName?: string | null;
  actedAt?: string | null;
  note?: string | null;
};

export type ApprovalSummary = {
  status: ApprovalStatus;
  approvedCount: number;
  totalSteps: number;
  currentStepOrder?: number | null;
  steps: ApprovalStep[];
};

export type ApprovalDecisionPayload = {
  note?: string;
};

export type WorkflowStepConfig = {
  order: number;
  approverType: ApprovalApproverType;
  targetId?: string | null;
  targetLabel?: string | null;
  mode: ApprovalStepMode;
  fallbackRoleId?: string | null;
  fallbackRoleName?: string | null;
};
