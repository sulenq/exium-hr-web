// src/routes/hr/route.tsx

import { FlaggedRouteGuard } from "@/features/shared/components/flagged-route-guard";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { HR_NAVS } from "@/shared/constants/hr.navs";
import type { NavItem } from "@/shared/types/nav.type";
import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <HrAppShell showSwitchToEss={true}>
      <FlaggedRouteGuard
        navs={HR_NAVS as Record<string, NavItem>}
        homePath={"/hr/dashboard"}
      >
        <Outlet />
      </FlaggedRouteGuard>
    </HrAppShell>
  );
}
