// src/routes/hr/payroll/history.tsx

import { HrPayrollHistoryPage } from "@/features/hr/pages/hr.payroll-history.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/history")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollHistoryPage />;
}
