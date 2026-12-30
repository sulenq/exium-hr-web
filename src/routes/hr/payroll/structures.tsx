// src/routes/hr/payroll/structures.tsx

import { HrPayrollStructuresPage } from "@/features/hr/pages/hr.payroll-structures.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/payroll/structures")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPayrollStructuresPage />;
}
