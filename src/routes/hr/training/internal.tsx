// src/routes/hr/training/internal.tsx

import { HrTrainingInternalPage } from "@/features/hr/pages/hr.training-internal.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/training/internal")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrTrainingInternalPage />;
}
