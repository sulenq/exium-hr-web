// src/routes/hr/dashboard/operations.tsx

import { HrDashboardOperationsPage } from "@/features/hr/pages/hr.dashboard.operations.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/dashboard/operations")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrDashboardOperationsPage />;
}
