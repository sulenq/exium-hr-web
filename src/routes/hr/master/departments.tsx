// src/routes/hr/master/departments.tsx

import { HrMasterDepartmentsPage } from "@/features/hr/pages/hr.master-departments.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/departments")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterDepartmentsPage />;
}
