// src/routes/hr/audit-logs.tsx

import { HrAuditLogsPage } from "@/features/hr/pages/hr.audit-logs.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/audit-logs")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAuditLogsPage />;
}
