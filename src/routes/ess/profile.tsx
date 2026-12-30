// src/routes/ess/profile.tsx

import { EssProfilePage } from "@/features/ess/pages/ess.profile.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssProfilePage />;
}
