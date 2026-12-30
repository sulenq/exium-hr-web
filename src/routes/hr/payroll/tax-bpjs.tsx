// src/routes/hr/payroll/tax-bpjs.tsx

import { HrPayrollTaxBpjsPage } from "@/features/hr/pages/hr.payroll-tax-bpjs.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/tax-bpjs")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollTaxBpjsPage />;
}
