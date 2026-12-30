// src/routes/hr/employees/change-requests.tsx

import { HrEmployeesChangeRequestsPage } from "@/features/hr/pages/hr.employees-change-requests.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/change-requests")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrEmployeesChangeRequestsPage />;
}
