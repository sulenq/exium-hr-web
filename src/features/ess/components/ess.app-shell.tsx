// src/features/ess/components/ess.app-shell.tsx

"use client";

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { NavButton } from "@/design-system/components/navigation/nav/nav.button";
import { CommonAppShell2 } from "@/design-system/components/shell/common-app-shell/common-app-shell-2";
import type { EssAppShellProps } from "@/features/ess/types/ess-app-shell.type";
import { ESS_NAV_GROUPS } from "@/shared/constants/ess.nav-groups";
import { ESS_NAVS } from "@/shared/constants/ess.navs";
import type { NavGroup, NavItem } from "@/shared/types/nav.type";
import { applyDevModeNavFlags } from "@/shared/utils/navigation/nav-flag.utils";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

const ESS_SHELL_SIDEBAR_KEY = "ess-shell";
const RESOLVED_ESS_NAVS = applyDevModeNavFlags(
  ESS_NAVS as Record<string, NavItem>,
);

export const EssAppShell = (props: EssAppShellProps) => {
  // Props
  const { children, canAccessHr = false, ...restProps } = props;

  // Hooks
  const navigate = useNavigate();

  return (
    <CommonAppShell2
      navs={RESOLVED_ESS_NAVS}
      navGroups={ESS_NAV_GROUPS as NavGroup<string>[]}
      sidebarKey={ESS_SHELL_SIDEBAR_KEY}
      homePath={"/ess/home"}
      searchModalKey={"essNavsSearch"}
      searchQueryKey={"ess_navs_search"}
      profilePath={"/ess/profile"}
      switchApp={
        canAccessHr ? { label: "HR Admin", to: "/hr/dashboard" } : undefined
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
                  void navigate({ to: "/hr/dashboard", resetScroll: false });
                }}
              >
                <AppIcon icon={ArrowsClockwiseIcon} />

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

