// src/routes/hr/payroll/index.tsx

import { HrPayrollPage } from "@/features/hr/pages/hr.payroll.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollPage />;
}
