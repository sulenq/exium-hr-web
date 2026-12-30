// src/routes/hr/schedules/roster.tsx

import { HrSchedulesRosterPage } from "@/features/hr/pages/hr.schedules-roster.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/schedules/roster")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrSchedulesRosterPage />;
}
