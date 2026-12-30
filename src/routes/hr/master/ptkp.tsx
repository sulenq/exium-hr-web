// src/routes/hr/master/ptkp.tsx

import { HrMasterPtkpPage } from "@/features/hr/pages/hr.master-ptkp.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/ptkp")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterPtkpPage />;
}
