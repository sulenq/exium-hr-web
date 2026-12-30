// src/routes/hr/master/roles.tsx

import { HrMasterRolesPage } from "@/features/hr/pages/hr.master-roles.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/roles")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterRolesPage />;
}
