// src/routes/hr/recruitment/candidates.tsx

import { HrRecruitmentCandidatesPage } from "@/features/hr/pages/hr.recruitment-candidates.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/recruitment/candidates")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrRecruitmentCandidatesPage />;
}
