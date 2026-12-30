// src/routes/hr/training/history.tsx

import { HrTrainingHistoryPage } from "@/features/hr/pages/hr.training-history.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/training/history")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrTrainingHistoryPage />;
}
