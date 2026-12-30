// src/routes/hr/employees/changes.tsx

import { HrEmployeesChangesPage } from "@/features/hr/pages/hr.employees-changes.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/changes")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrEmployeesChangesPage />;
}
