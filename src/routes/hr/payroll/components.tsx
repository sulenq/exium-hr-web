// src/routes/hr/payroll/components.tsx

import { HrPayrollComponentsPage } from "@/features/hr/pages/hr.payroll-components.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/components")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollComponentsPage />;
}
