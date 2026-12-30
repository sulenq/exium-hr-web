// src/routes/ess/home/reimbursements.tsx

import { EssReimbursementsPage } from "@/features/ess/pages/ess.reimbursements.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/reimbursements")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssReimbursementsPage />;
}
