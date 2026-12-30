// src/routes/hr/master/approvals.tsx

import { HrMasterApprovalsPage } from "@/features/hr/pages/hr.master-approvals.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/approvals")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterApprovalsPage />;
}
