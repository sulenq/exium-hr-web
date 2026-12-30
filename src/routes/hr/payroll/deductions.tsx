// src/routes/hr/payroll/deductions.tsx

import { HrPayrollDeductionsPage } from "@/features/hr/pages/hr.payroll-deductions.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/deductions")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollDeductionsPage />;
}
