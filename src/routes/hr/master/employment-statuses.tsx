// src/routes/hr/master/employment-statuses.tsx

import { HrMasterEmploymentStatusesPage } from "@/features/hr/pages/hr.master-employment-statuses.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/employment-statuses")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterEmploymentStatusesPage />;
}
