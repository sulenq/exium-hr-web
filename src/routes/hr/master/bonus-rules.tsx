// src/routes/hr/master/bonus-rules.tsx

import { HrMasterBonusRulesPage } from "@/features/hr/pages/hr.master-bonus-rules.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/master/bonus-rules")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrMasterBonusRulesPage />;
}

