// src/routes/hr/master/branches.tsx

import { HrMasterBranchesPage } from "@/features/hr/pages/hr.master-branches.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/branches")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterBranchesPage />;
}
