// src/routes/hr/master/positions.tsx

import { HrMasterPositionsPage } from "@/features/hr/pages/hr.master-positions.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/positions")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterPositionsPage />;
}
