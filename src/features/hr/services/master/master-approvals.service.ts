// src/features/hr/services/master/master-approvals.service.ts

import { masterApprovalsApi } from "@/features/hr/api/master/master-approvals.api";
import type {
  CreateMasterApprovalWorkflowPayload,
  MasterApprovalWorkflow,
  MasterApprovalWorkflowQueryParams,
  UpdateMasterApprovalWorkflowPayload,
} from "@/features/hr/types/master/master-approvals.type";
import type { PaginatedResponse } from "@/shared/types/common-response.type";

export const masterApprovalsService = {
  list: (
    params?: MasterApprovalWorkflowQueryParams,
    signal?: AbortSignal,
  ): Promise<PaginatedResponse<MasterApprovalWorkflow>> =>
    masterApprovalsApi.list(params, signal),

  detail: (id: string, signal?: AbortSignal): Promise<MasterApprovalWorkflow> =>
    masterApprovalsApi.detail(id, signal),

  create: (
    payload: CreateMasterApprovalWorkflowPayload,
    signal?: AbortSignal,
  ): Promise<MasterApprovalWorkflow> =>
    masterApprovalsApi.create(payload, signal),

  update: (
    id: string,
    payload: UpdateMasterApprovalWorkflowPayload,
    signal?: AbortSignal,
  ): Promise<MasterApprovalWorkflow> =>
    masterApprovalsApi.update(id, payload, signal),

  remove: (id: string, signal?: AbortSignal): Promise<void> =>
    masterApprovalsApi.remove(id, signal),
};
