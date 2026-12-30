// src/routes/ess/tax-documents.tsx

import { EssTaxDocumentsPage } from "@/features/ess/pages/ess.tax-documents.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/tax-documents")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssTaxDocumentsPage />;
}
