// src/routes/hr/master/overtime-policies.tsx

import { HrMasterOvertimePoliciesPage } from "@/features/hr/pages/hr.master-overtime-policies.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/overtime-policies")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterOvertimePoliciesPage />;
}
