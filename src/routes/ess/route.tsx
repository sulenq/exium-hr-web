// src/routes/ess/route.tsx

import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ess")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <EssAppShell canAccessHr={true}>
      <Outlet />
    </EssAppShell>
  );
}
