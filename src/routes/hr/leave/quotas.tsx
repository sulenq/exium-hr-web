// src/routes/hr/leave/quotas.tsx

import { HrLeaveQuotasPage } from "@/features/hr/pages/hr.leave-quotas.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/leave/quotas")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrLeaveQuotasPage />;
}
