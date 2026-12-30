// src/routes/hr/training/external.tsx

import { HrTrainingExternalPage } from "@/features/hr/pages/hr.training-external.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/training/external")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrTrainingExternalPage />;
}
