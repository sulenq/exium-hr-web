// src/routes/welcome.tsx

import { Logo } from "@/design-system/components/branding/logo/logo";
import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { P } from "@/design-system/components/typography/p/p";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { ESS_NAVS } from "@/shared/constants/ess.navs";
import { HR_NAVS } from "@/shared/constants/hr.navs";
import { t } from "@/shared/libs/i18n";
import type { NavItem } from "@/shared/types/nav.type";
import type { ResolvedRecentNavItem } from "@/shared/types/recent-nav.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { getRecentNavs } from "@/shared/utils/navigation/recent-nav.utils";
import {
  ArrowUpRightIcon,
  BuildingsIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";

const WELCOME_NAV_ITEMS: NavItem[] = [
  ...Object.values(ESS_NAVS),
  ...Object.values(HR_NAVS),
];

const resolveRecentNavItems = (): ResolvedRecentNavItem[] => {
  const history = getRecentNavs();
  const resolved: ResolvedRecentNavItem[] = [];

  for (const item of history) {
    const matchingNav = WELCOME_NAV_ITEMS.find(
      (nav) => nav.pathname === item.pathname,
    );
    if (!matchingNav) continue;

    const title =
      matchingNav.title ??
      (matchingNav.titleKey ? t[matchingNav.titleKey]() : undefined) ??
      item.title ??
      item.pathname;

    resolved.push({
      pathname: item.pathname,
      title,
      icon: matchingNav.icon,
    });
  }

  return resolved;
};

export const Route = createFileRoute("/welcome")({
  component: RouteComponent,
});

function RouteComponent() {
  // Hooks
  const navigate = useNavigate();

  // Derived Values
  const recentNavItems = useMemo(() => resolveRecentNavItems(), []);

  return (
    <EssAppShell canAccessHr={true}>
      <VStack
        w={"full"}
        h={"full"}
        minH={"full"}
        justify={"center"}
        align={"center"}
        p={{ base: 4, md: 6 }}
        gap={6}
      >
        <VStack align={"center"} gap={4}>
          <Logo boxSize={20} />

          <P fontSize={"xl"} fontWeight={"medium"} textAlign={"center"}>
            {t["welcome.subtitle"]()}
          </P>
        </VStack>

        <HStack gap={3} flexWrap={"wrap"} justify={"center"}>
          <NavLink to={"/ess/home"} asChild={true}>
            <Button
              variant={"outline"}
              borderColor={"an0"}
              _hover={{
                bg: "bg.subtle",
              }}
            >
              <AppIcon icon={UserIcon} />

              {"Portal Karyawan"}
            </Button>
          </NavLink>

          <NavLink to={"/hr/dashboard"} asChild={true}>
            <Button
              variant={"outline"}
              borderColor={"an0"}
              _hover={{
                bg: "bg.subtle",
              }}
            >
              <AppIcon icon={BuildingsIcon} />

              {"HR Admin"}
            </Button>
          </NavLink>
        </HStack>

        {!isEmptyArray(recentNavItems) && (
          <VStack w={"full"} maxW={"360px"} gap={3} align={"center"}>
            <Separator w={"60px"} />

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Terakhir dibuka"}
            </P>

            <VStack w={"full"} gap={2}>
              {recentNavItems.map((nav) => (
                <Button
                  key={nav.pathname}
                  variant={"outline"}
                  borderColor={"an0"}
                  w={"full"}
                  h={"auto"}
                  py={2}
                  justifyContent={"space-between"}
                  onClick={() => {
                    void navigate({ to: nav.pathname });
                  }}
                  _hover={{
                    bg: "bg.subtle",
                  }}
                >
                  <HStack gap={3} align={"center"} minW={0}>
                    {nav.icon && <AppIcon icon={nav.icon} flexShrink={0} />}

                    <VStack align={"start"} textAlign={"left"} minW={0}>
                      <P fontWeight={"medium"} lineClamp={1}>
                        {nav.title}
                      </P>

                      <P fontSize={"xs"} color={"fg.subtle"} lineClamp={1}>
                        {nav.pathname}
                      </P>
                    </VStack>
                  </HStack>

                  <AppIcon
                    icon={ArrowUpRightIcon}
                    color={"fg.subtle"}
                    flexShrink={0}
                  />
                </Button>
              ))}
            </VStack>
          </VStack>
        )}
      </VStack>
    </EssAppShell>
  );
}
