// src/routes/ess/home/patrol.tsx

import { EssPatrolPage } from "@/features/ess/pages/ess.patrol.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/patrol")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssPatrolPage />;
}
