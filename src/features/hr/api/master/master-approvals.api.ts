// src/features/hr/api/master/master-approvals.api.ts

import { createMasterCrudApi } from "@/features/hr/api/master/master-crud.api";
import type {
  CreateMasterApprovalWorkflowPayload,
  MasterApprovalWorkflow,
  MasterApprovalWorkflowQueryParams,
  UpdateMasterApprovalWorkflowPayload,
} from "@/features/hr/types/master/master-approvals.type";
import { DUMMY_HR_MASTER_APPROVALS_ITEMS } from "@/shared/constants/dummy-data/hr/master/approvals.dummy";
import type {
  ApprovalModuleKey,
  WorkflowStepConfig,
} from "@/shared/types/approval.type";
import { createClientAuditStamp } from "@/shared/utils/api/api-response.utils";

export const MASTER_APPROVALS_ENDPOINT = "/api/v1/hr/master/approvals";

const APPROVER_LABEL: Record<WorkflowStepConfig["approverType"], string> = {
  direct_manager: "Atasan Langsung",
  department_head: "Kepala Unit",
  user: "User Tertentu",
  position: "Jabatan",
  role: "Role",
};

function summarizeFlow(steps: WorkflowStepConfig[]): string {
  return steps
    .map((s) => s.targetLabel || APPROVER_LABEL[s.approverType])
    .join(" → ");
}

const DEFAULT_MODULE_KEYS: ApprovalModuleKey[] = [
  "leave",
  "overtime",
  "shift_swap",
];

const INITIAL_WORKFLOWS: MasterApprovalWorkflow[] =
  DUMMY_HR_MASTER_APPROVALS_ITEMS.map((item, idx) => ({
    ...createClientAuditStamp("System Seed"),
    id: item.id,
    moduleKey: DEFAULT_MODULE_KEYS[idx] ?? "leave",
    name: item.module,
    flowSummary: item.flow,
    steps: [
      {
        order: 1,
        approverType: "direct_manager",
        targetLabel: "Atasan Langsung",
        mode: "any",
        fallbackRoleId: "1",
        fallbackRoleName: "Super Admin HR",
      },
      {
        order: 2,
        approverType: "role",
        targetId: "1",
        targetLabel: "HR Admin",
        mode: "any",
        fallbackRoleId: "1",
        fallbackRoleName: "Super Admin HR",
      },
    ],
    isActive: true,
  }));

export const masterApprovalsApi = createMasterCrudApi<
  MasterApprovalWorkflow,
  MasterApprovalWorkflowQueryParams,
  CreateMasterApprovalWorkflowPayload,
  UpdateMasterApprovalWorkflowPayload
>({
  endpoint: MASTER_APPROVALS_ENDPOINT,
  idPrefix: "wf",
  initialDummyItems: INITIAL_WORKFLOWS,
  searchPredicate: (item, q) =>
    item.name.toLowerCase().includes(q) ||
    item.moduleKey.toLowerCase().includes(q) ||
    item.flowSummary.toLowerCase().includes(q),
  filterPredicate: (item, params) => {
    if (params?.moduleKey && item.moduleKey !== params.moduleKey) return false;
    if (params?.isActive !== undefined && item.isActive !== params.isActive) {
      return false;
    }
    return true;
  },
  mapCreateDummy: (payload, id) => ({
    ...createClientAuditStamp(),
    id,
    moduleKey: payload.moduleKey,
    name: payload.name,
    flowSummary: summarizeFlow(payload.steps),
    steps: payload.steps,
    isActive: payload.isActive ?? true,
  }),
  mapUpdateDummy: (existing, payload) => {
    const nextSteps = payload.steps ?? existing.steps;
    return {
      ...existing,
      ...payload,
      steps: nextSteps,
      flowSummary: summarizeFlow(nextSteps),
    };
  },
});

