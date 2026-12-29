// src/features/shared/components/ess-app-shell.tsx

"use client";

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { NavButton } from "@/design-system/components/navigation/nav/nav.button";
import { CommonAppShell2 } from "@/design-system/components/shell/common-app-shell/common-app-shell-2";
import type { EssAppShellProps } from "@/features/shared/types/app-shell.type";
import { ESS_NAV_GROUPS } from "@/shared/constants/ess.nav-groups";
import { ESS_NAVS } from "@/shared/constants/ess.navs";
import type { NavGroup, NavItem } from "@/shared/types/nav.type";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

const ESS_SHELL_SIDEBAR_KEY = "ess-shell";

export const EssAppShell = (props: EssAppShellProps) => {
  // Props
  const { children, canAccessHr = false, ...restProps } = props;

  // Hooks
  const navigate = useNavigate();

  return (
    <CommonAppShell2
      navs={ESS_NAVS as Record<string, NavItem>}
      navGroups={ESS_NAV_GROUPS as NavGroup<string>[]}
      sidebarKey={ESS_SHELL_SIDEBAR_KEY}
      homePath={"/ess"}
      searchModalKey={"essNavsSearch"}
      searchQueryKey={"ess_navs_search"}
      switchApp={canAccessHr ? { label: "HR Admin", to: "/hr" } : undefined}
      switchApp={
        canAccessHr ? { label: "HR Admin", to: "/hr" } : undefined
      }
      sidebarFooterExtra={
        canAccessHr
          ? (isExpanded) => (
              <NavButton
                aria-label={"HR Admin"}
                w={isExpanded ? "full" : undefined}
                h={"40px"}
                tooltip={!isExpanded ? "HR Admin" : undefined}
                tooltipProps={{
                  positioning: { placement: "right" },
                  openDelay: 0,
                }}
                onClick={() => {
                  void navigate({ to: "/hr", resetScroll: false });
                }}
              >
                <AppIcon icon={ArrowsLeftRightIcon} />

                {isExpanded && "HR Admin"}
              </NavButton>
            )
          : undefined
      }
      {...restProps}
    >
      {children}
    </CommonAppShell2>
  );
};
