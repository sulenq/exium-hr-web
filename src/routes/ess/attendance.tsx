// src/routes/ess/attendance.tsx

import { EssAttendancePage } from "@/features/ess/pages/ess.attendance.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/attendance")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssAttendancePage />;
}
