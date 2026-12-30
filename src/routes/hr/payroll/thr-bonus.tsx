// src/routes/hr/payroll/thr-bonus.tsx

import { HrPayrollThrBonusPage } from "@/features/hr/pages/hr.payroll-thr-bonus.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/thr-bonus")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollThrBonusPage />;
}
