// src/routes/ess/home/cash-advance.tsx

import { EssCashAdvancePage } from "@/features/ess/pages/ess.cash-advance.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/cash-advance")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssCashAdvancePage />;
}

