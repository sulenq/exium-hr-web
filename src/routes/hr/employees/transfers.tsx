// src/routes/hr/employees/transfers.tsx

import { HrEmployeesTransfersPage } from "@/features/hr/pages/hr.employees-transfers.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/transfers")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrEmployeesTransfersPage />;
}
