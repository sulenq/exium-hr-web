// src/routes/hr/recruitment/jobs.tsx

import { HrRecruitmentJobsPage } from "@/features/hr/pages/hr.recruitment-jobs.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/recruitment/jobs")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrRecruitmentJobsPage />;
}
