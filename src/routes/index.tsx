// src/routes/index.tsx

import { SignInPage } from "@/routes/sign-in";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: SignInPage,
});
