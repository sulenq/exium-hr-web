// src/routes/hr/attendance/index.tsx

import { HrAttendancePage } from "@/features/hr/pages/hr.attendance.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/attendance/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAttendancePage />;
}
