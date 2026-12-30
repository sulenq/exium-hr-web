// src/routes/hr/payroll/runs.tsx

import { HrPayrollRunsPage } from "@/features/hr/pages/hr.payroll-runs.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/runs")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollRunsPage />;
}
