// src/routes/hr/master/non-shift-hours.tsx

import { HrMasterNonShiftHoursPage } from "@/features/hr/pages/hr.master-non-shift-hours.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/non-shift-hours")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterNonShiftHoursPage />;
}
