// src/routes/hr/employees/index.tsx

import { HrEmployeesPage } from "@/features/hr/pages/hr.employees.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrEmployeesPage />;
}
