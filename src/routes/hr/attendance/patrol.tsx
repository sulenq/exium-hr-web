// src/routes/hr/attendance/patrol.tsx

import { HrAttendancePatrolPage } from "@/features/hr/pages/hr.attendance-patrol.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/attendance/patrol")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAttendancePatrolPage />;
}
