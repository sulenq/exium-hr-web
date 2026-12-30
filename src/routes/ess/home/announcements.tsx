// src/routes/ess/home/announcements.tsx

import { EssAnnouncementsPage } from "@/features/ess/pages/ess.announcements.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/announcements")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssAnnouncementsPage />;
}
