// src/routes/hr/master/leave-types.tsx

import { HrMasterLeaveTypesPage } from "@/features/hr/pages/hr.master-leave-types.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/leave-types")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterLeaveTypesPage />;
}
