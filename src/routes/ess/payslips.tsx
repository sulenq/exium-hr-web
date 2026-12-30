// src/routes/ess/payslips.tsx

import { EssPayslipsPage } from "@/features/ess/pages/ess.payslips.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/payslips")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssPayslipsPage />;
}
