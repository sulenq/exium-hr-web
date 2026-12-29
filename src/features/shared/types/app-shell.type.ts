// src/features/shared/types/app-shell.type.ts

import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";
import type { ReactNode } from "react";

export type HrAppShellProps = StackProps & {
  children?: ReactNode;
  /** Show shortcut button to switch into the ESS portal (`/ess`). */
  showSwitchToEss?: boolean;
};

export type EssAppShellProps = StackProps & {
  children?: ReactNode;
  /** Show shortcut button to switch back into HR Admin (`/hr`). */
  canAccessHr?: boolean;
};

