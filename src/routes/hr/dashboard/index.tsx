// src/routes/hr/dashboard/index.tsx

import { HrDashboardSummaryPage } from "@/features/hr/pages/hr.dashboard.summary.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/dashboard/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrDashboardSummaryPage />;
}
