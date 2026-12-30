// src/routes/hr/recruitment/index.tsx

import { HrRecruitmentPage } from "@/features/hr/pages/hr.recruitment.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/recruitment/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrRecruitmentPage />;
}
