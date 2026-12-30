// src/routes/hr/reports/attendance.tsx

import { HrReportsAttendancePage } from "@/features/hr/pages/hr.reports-attendance.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/reports/attendance")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrReportsAttendancePage />;
}
