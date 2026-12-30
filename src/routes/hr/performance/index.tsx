// src/routes/hr/performance/index.tsx

import { HrPerformancePage } from "@/features/hr/pages/hr.performance.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/performance/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrPerformancePage />;
}
