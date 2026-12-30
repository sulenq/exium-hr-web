// src/routes/hr/reports/index.tsx

import { HrReportsPage } from "@/features/hr/pages/hr.reports.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/reports/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrReportsPage />;
}
