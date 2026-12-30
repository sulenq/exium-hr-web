// src/routes/ess/requests/leave.tsx

import { EssRequestsLeavePage } from "@/features/ess/pages/ess.requests-leave.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/requests/leave")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssRequestsLeavePage />;
}
