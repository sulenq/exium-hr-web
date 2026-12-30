// src/routes/hr/reports/payroll-tax.tsx

import { HrReportsPayrollTaxPage } from "@/features/hr/pages/hr.reports-payroll-tax.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/reports/payroll-tax")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrReportsPayrollTaxPage />;
}
