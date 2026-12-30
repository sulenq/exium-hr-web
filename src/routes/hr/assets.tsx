// src/routes/hr/assets.tsx

import { HrAssetsPage } from "@/features/hr/pages/hr.assets.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/assets")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAssetsPage />;
}
