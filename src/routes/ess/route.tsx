// src/routes/ess/route.tsx

import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { FlaggedRouteGuard } from "@/features/shared/components/flagged-route-guard";
import { ESS_NAVS } from "@/shared/constants/ess.navs";
import type { NavItem } from "@/shared/types/nav.type";
import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <EssAppShell canAccessHr={true}>
      <FlaggedRouteGuard
        navs={ESS_NAVS as Record<string, NavItem>}
        homePath={"/ess/home"}
      >
        <Outlet />
      </FlaggedRouteGuard>
    </EssAppShell>
  );
}
