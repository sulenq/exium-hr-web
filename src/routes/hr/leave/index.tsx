// src/routes/hr/leave/index.tsx

import { HrLeavePage } from "@/features/hr/pages/hr.leave.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/leave/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrLeavePage />;
}
