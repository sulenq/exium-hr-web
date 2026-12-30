// src/routes/ess/schedules.tsx

import { EssSchedulesPage } from "@/features/ess/pages/ess.schedules.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/schedules")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssSchedulesPage />;
}
