// src/routes/hr/leave/requests.tsx

import { HrLeaveRequestsPage } from "@/features/hr/pages/hr.leave-requests.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/leave/requests")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrLeaveRequestsPage />;
}
