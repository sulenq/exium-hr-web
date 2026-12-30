// src/routes/ess/home/documents.tsx

import { EssDocumentsPage } from "@/features/ess/pages/ess.documents.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssDocumentsPage />;
}
