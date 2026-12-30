// src/routes/ess/home/overtime.tsx

import { EssRequestsOvertimePage } from "@/features/ess/pages/ess.requests-overtime.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/overtime")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssRequestsOvertimePage />;
}
