// src/routes/hr/schedules/index.tsx

import { HrSchedulesPage } from "@/features/hr/pages/hr.schedules.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/schedules/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrSchedulesPage />;
}
