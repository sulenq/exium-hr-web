// src/routes/hr/training/index.tsx

import { HrTrainingPage } from "@/features/hr/pages/hr.training.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/training/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrTrainingPage />;
}
