// src/routes/hr/dashboard/executive.tsx

import { HrDashboardExecutivePage } from "@/features/hr/pages/hr.dashboard.executive.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/dashboard/executive")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrDashboardExecutivePage />;
}
