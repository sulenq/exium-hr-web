// src/routes/hr/announcements.tsx

import { HrAnnouncementsPage } from "@/features/hr/pages/hr.announcements.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/announcements")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrAnnouncementsPage />;
}
