// src/routes/ess/home/payslips.tsx

import { EssPayslipsPage } from "@/features/ess/pages/ess.payslips.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/payslips")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssPayslipsPage />;
}
