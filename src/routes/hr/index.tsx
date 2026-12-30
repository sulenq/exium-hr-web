// src/routes/hr/index.tsx

import { HrDashboardPage } from "@/features/hr/pages/hr.dashboard.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrDashboardPage />;
}
