// src/routes/hr/master/educations.tsx

import { HrMasterEducationsPage } from "@/features/hr/pages/hr.master-educations.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/educations")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterEducationsPage />;
}
