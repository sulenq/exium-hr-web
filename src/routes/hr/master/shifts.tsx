// src/routes/hr/master/shifts.tsx

import { HrMasterShiftsPage } from "@/features/hr/pages/hr.master-shifts.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/shifts")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterShiftsPage />;
}
