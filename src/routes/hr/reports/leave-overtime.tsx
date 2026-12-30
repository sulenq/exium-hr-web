// src/routes/hr/reports/leave-overtime.tsx

import { HrReportsLeaveOvertimePage } from "@/features/hr/pages/hr.reports-leave-overtime.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/reports/leave-overtime")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrReportsLeaveOvertimePage />;
}
