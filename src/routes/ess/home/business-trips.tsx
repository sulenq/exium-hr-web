// src/routes/ess/home/business-trips.tsx

import { EssBusinessTripsPage } from "@/features/ess/pages/ess.business-trips.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/business-trips")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssBusinessTripsPage />;
}
