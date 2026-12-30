// src/routes/hr/overtime/index.tsx

import { HrOvertimePage } from "@/features/hr/pages/hr.overtime.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/overtime/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrOvertimePage />;
}
