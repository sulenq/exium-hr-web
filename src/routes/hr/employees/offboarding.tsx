// src/routes/hr/employees/offboarding.tsx

import { HrEmployeesOffboardingPage } from "@/features/hr/pages/hr.employees-offboarding.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/offboarding")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrEmployeesOffboardingPage />;
}
