// src/routes/hr/master/lookup-tables.tsx

import { HrMasterLookupTablesPage } from "@/features/hr/pages/hr.master-lookup-tables.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/lookup-tables")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterLookupTablesPage />;
}
