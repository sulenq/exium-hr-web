// src/routes/hr/master/client-sites.tsx

import { HrMasterClientSitesPage } from "@/features/hr/pages/hr.master-client-sites.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/client-sites")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterClientSitesPage />;
}

