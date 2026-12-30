// src/routes/hr/master/payroll-schedules.tsx

import { HrMasterPayrollSchedulesPage } from "@/features/hr/pages/hr.master-payroll-schedules.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/payroll-schedules")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterPayrollSchedulesPage />;
}
