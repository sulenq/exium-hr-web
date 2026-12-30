// src/routes/hr/reimbursements.tsx

import { HrReimbursementsPage } from "@/features/hr/pages/hr.reimbursements.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/reimbursements")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrReimbursementsPage />;
}
