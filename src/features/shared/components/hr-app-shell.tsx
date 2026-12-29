// src/features/shared/components/hr-app-shell.tsx

"use client";

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { NavButton } from "@/design-system/components/navigation/nav/nav.button";
import { CommonAppShell2 } from "@/design-system/components/shell/common-app-shell/common-app-shell-2";
import type { HrAppShellProps } from "@/features/shared/types/app-shell.type";
import { HR_NAV_GROUPS } from "@/shared/constants/hr.nav-groups";
import { HR_NAVS } from "@/shared/constants/hr.navs";
import type { NavGroup, NavItem } from "@/shared/types/nav.type";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

const HR_SHELL_SIDEBAR_KEY = "hr-shell";

export const HrAppShell = (props: HrAppShellProps) => {
  // Props
  const { children, showSwitchToEss = true, ...restProps } = props;

  // Hooks
  const navigate = useNavigate();

  return (
    <CommonAppShell2
      navs={HR_NAVS as Record<string, NavItem>}
      navGroups={HR_NAV_GROUPS as NavGroup<string>[]}
      sidebarKey={HR_SHELL_SIDEBAR_KEY}
      homePath={"/hr"}
      searchModalKey={"hrNavsSearch"}
      searchQueryKey={"hr_navs_search"}
      switchApp={
        showSwitchToEss ? { label: "Portal Karyawan", to: "/ess" } : undefined
      }
      switchApp={
        showSwitchToEss
          ? { label: "Portal Karyawan", to: "/ess" }
          : undefined
      }
      sidebarFooterExtra={
        showSwitchToEss
          ? (isExpanded) => (
              <NavButton
                aria-label={"Portal Karyawan"}
                w={isExpanded ? "full" : undefined}
                h={"40px"}
                tooltip={!isExpanded ? "Portal Karyawan" : undefined}
                tooltipProps={{
                  positioning: { placement: "right" },
                  openDelay: 0,
                }}
                onClick={() => {
                  void navigate({ to: "/ess", resetScroll: false });
                }}
              >
                <AppIcon icon={ArrowsLeftRightIcon} />

                {isExpanded && "Portal Karyawan"}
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
