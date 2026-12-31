// src/routes/hr/schedules/relievers.tsx

import { HrSchedulesRelieversPage } from "@/features/hr/pages/hr.schedules-relievers.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/schedules/relievers")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrSchedulesRelieversPage />;
}

