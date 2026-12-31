// src/routes/hr/data-transfer/index.tsx

import { HrDataTransferPage } from "@/features/hr/pages/hr.data-transfer.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/data-transfer/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrDataTransferPage />;
}

