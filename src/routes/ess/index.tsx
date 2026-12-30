// src/routes/ess/index.tsx

import { EssHomePage } from "@/features/ess/pages/ess.home.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssHomePage />;
}
