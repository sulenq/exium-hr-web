// src/routes/hr/employees/$employeeId.tsx

import { HrEmployeeDetailPage } from "@/features/hr/pages/hr.employee-detail.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/$employeeId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { employeeId } = Route.useParams();
  return <HrEmployeeDetailPage employeeId={employeeId} />;
}
