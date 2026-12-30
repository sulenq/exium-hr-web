// src/routes/ess/index.tsx

import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ess/")({
  beforeLoad: () => {
    throw redirect({ to: "/ess/home" });
  },
});
