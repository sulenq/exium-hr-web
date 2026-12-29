// src/design-system/components/shell/common-app-shell/common-app-shell.type.ts

import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";
import type { UserProfilePopoverSwitchAppConfig } from "@/features/auth/types/user-profile-popover.type";
import type { NavGroup, NavItem } from "@/shared/types/nav.type";
import type { ReactNode } from "react";

export type CommonAppShellProps = StackProps & {
  /** Page content. Defaults to the router `Outlet`. */
  children?: ReactNode;
  /** Navigation item registry (defaults to `APP_NAVS_SSOT`). */
  navs?: Record<string, NavItem>;
  /** Grouped navigation tree (defaults to `APP_NAV_GROUPS_LIST`). */
  navGroups?: NavGroup<string>[];
  /** Unique sidebar persistence key (defaults to `"common-app2"`). */
  sidebarKey?: string;
  /** Home pathname linked from the sidebar logo (defaults to `"/"`). */
  homePath?: string;
  /** Modal key for the sidebar nav search overlay. */
  searchModalKey?: string;
  /** Query param key for the sidebar nav search overlay. */
  searchQueryKey?: string;
  /** Optional extra slot rendered inside the sidebar footer above Settings (e.g. Switch App). */
  sidebarFooterExtra?: (isExpanded: boolean) => ReactNode;
  /** Optional app-switch action passed into `UserProfilePopoverTrigger` (visible on desktop & mobile). */
  switchApp?: UserProfilePopoverSwitchAppConfig;
};

export type CommonAppShellSidebarConfig = {
  navs: Record<string, NavItem>;
  navGroups: NavGroup<string>[];
  sidebarKey: string;
  homePath: string;
  searchModalKey: string;
  searchQueryKey: string;
  sidebarFooterExtra?: (isExpanded: boolean) => ReactNode;
  switchApp?: UserProfilePopoverSwitchAppConfig;
};
