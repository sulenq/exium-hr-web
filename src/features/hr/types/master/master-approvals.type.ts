// src/features/hr/types/master/master-approvals.type.ts

import type {
  ApprovalModuleKey,
  WorkflowStepConfig,
} from "@/shared/types/approval.type";
import type {
  AuditFields,
  PaginatedParams,
} from "@/shared/types/common-response.type";

export type MasterApprovalWorkflow = AuditFields & {
  id: string;
  moduleKey: ApprovalModuleKey;
  name: string;
  flowSummary: string;
  steps: WorkflowStepConfig[];
  isActive: boolean;
};

export type MasterApprovalWorkflowQueryParams = PaginatedParams & {
  moduleKey?: ApprovalModuleKey;
  isActive?: boolean;
};

export type CreateMasterApprovalWorkflowPayload = {
  moduleKey: ApprovalModuleKey;
  name: string;
  steps: WorkflowStepConfig[];
  isActive?: boolean;
};

export type UpdateMasterApprovalWorkflowPayload =
  Partial<CreateMasterApprovalWorkflowPayload>;

