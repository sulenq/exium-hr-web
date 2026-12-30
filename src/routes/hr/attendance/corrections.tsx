// src/routes/hr/attendance/corrections.tsx

import { HrAttendanceCorrectionsPage } from "@/features/hr/pages/hr.attendance-corrections.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/attendance/corrections")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAttendanceCorrectionsPage />;
}
