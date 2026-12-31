// src/routes/hr/reports/client-billing.tsx

import { HrReportsClientBillingPage } from "@/features/hr/pages/hr.reports-client-billing.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/reports/client-billing")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrReportsClientBillingPage />;
}

