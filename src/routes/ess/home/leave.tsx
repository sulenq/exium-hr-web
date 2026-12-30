// src/routes/ess/home/leave.tsx

import { EssRequestsLeavePage } from "@/features/ess/pages/ess.requests-leave.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/leave")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssRequestsLeavePage />;
}
