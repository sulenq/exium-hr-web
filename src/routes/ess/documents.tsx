// src/routes/ess/documents.tsx

import { EssDocumentsPage } from "@/features/ess/pages/ess.documents.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssDocumentsPage />;
}
