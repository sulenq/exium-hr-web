// src/routes/hr/route.tsx

import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <HrAppShell showSwitchToEss={true}>
      <Outlet />
    </HrAppShell>
  );
}
