// src/routes/hr/master/holidays.tsx

import { HrMasterHolidaysPage } from "@/features/hr/pages/hr.master-holidays.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/holidays")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterHolidaysPage />;
}
