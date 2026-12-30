// src/routes/ess/home/announcements/$announcementId.tsx

import { EssAnnouncementDetailPage } from "@/features/ess/pages/ess.announcement-detail.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/home/announcements/$announcementId")(
  {
    component: RouteComponent,
  },
);

function RouteComponent() {
  const { announcementId } = Route.useParams();
  return <EssAnnouncementDetailPage announcementId={announcementId} />;
}
