// src/routes/hr/business-trips.tsx

import { HrBusinessTripsPage } from "@/features/hr/pages/hr.business-trips.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/business-trips")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrBusinessTripsPage />;
}
