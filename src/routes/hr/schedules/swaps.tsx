// src/routes/hr/schedules/swaps.tsx

import { HrSchedulesSwapsPage } from "@/features/hr/pages/hr.schedules-swaps.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/schedules/swaps")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrSchedulesSwapsPage />;
}
