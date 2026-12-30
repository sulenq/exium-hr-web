// src/routes/ess/home/shift-swap.tsx

import { EssRequestsShiftSwapPage } from "@/features/ess/pages/ess.requests-shift-swap.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/shift-swap")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssRequestsShiftSwapPage />;
}
