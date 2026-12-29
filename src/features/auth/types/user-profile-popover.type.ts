// src/features/auth/types/user-profile-popover.type.ts

import type { ReactNode } from "react";

export type UserProfilePopoverSwitchAppConfig = {
  label: string;
  to: string;
};

export type UserProfilePopoverTriggerProps = {
  children?: ReactNode;
  switchApp?: UserProfilePopoverSwitchAppConfig;
};
