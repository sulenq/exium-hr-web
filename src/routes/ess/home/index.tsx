// src/routes/ess/home/index.tsx

import { EssHomePage } from "@/features/ess/pages/ess.home.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssHomePage />;
}
