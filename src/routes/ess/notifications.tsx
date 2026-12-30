// src/routes/ess/notifications.tsx

import { EssNotificationsPage } from "@/features/ess/pages/ess.notifications.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/notifications")({
  component: RouteComponent,
});

function RouteComponent() {
  return <EssNotificationsPage />;
}
