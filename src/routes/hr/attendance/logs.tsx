// src/routes/hr/attendance/logs.tsx

import { HrAttendanceLogsPage } from "@/features/hr/pages/hr.attendance-logs.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/attendance/logs")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAttendanceLogsPage />;
}
