// src/features/ess/pages/ess.home.page.tsx

import {
  AStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { AnimatedGrid } from "@/design-system/components/layout/grid/animated-grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { NavFlagBadge } from "@/design-system/components/navigation/nav/nav-flag-badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { EssAttendanceCard } from "@/features/ess/components/ess-attendance-card";
import { EssAnnouncementsCard } from "@/features/ess/components/ess-announcements-card";
import { ESS_SERVICES } from "@/features/ess/constants/ess-services.constant";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatSummaryGrid } from "@/features/shared/components/stat-summary-grid";
import { DUMMY_ESS_HOME_STATS } from "@/shared/constants/dummy-data/ess/home-stats.dummy";
import { isNavFlagBlocked } from "@/shared/utils/navigation/nav-flag.utils";
import { useNavigate } from "@tanstack/react-router";

export function EssHomePage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { user } = useAuthSession();
  const navigate = useNavigate();

  return (
    <AppContentContainer gap={4}>
      <PageTitle
        title={user?.name ? `Halo, ${user.name}` : "Portal Karyawan"}
        description={"Akses cepat presensi dan layanan mandiri karyawan."}
      />

      <EssAttendanceCard />

      <StatSummaryGrid items={DUMMY_ESS_HOME_STATS} minChildWidth={"200px"} />

      <AStack align={"start"} gap={4} w={"full"}>
        <VStack flex={1} minW={0} w={"full"} gap={2}>
          <AnimatedGrid minChildWidth={110} gap={2} w={"full"}>
            {ESS_SERVICES.map((item) => {
              const Icon = item.icon;
              const isBlocked = isNavFlagBlocked(item.flag);
              return (
                <VStack
                  key={item.id}
                  data-flip-id={item.id}
                  as={"button"}
                  aria-disabled={isBlocked || undefined}
                  tabIndex={isBlocked ? -1 : undefined}
                  pos={"relative"}
                  align={"center"}
                  justify={"start"}
                  gap={2}
                  px={2}
                  py={3}
                  rounded={radii.container}
                  bg={"bg.body"}
                  opacity={isBlocked ? 0.55 : 1}
                  cursor={isBlocked ? "not-allowed" : "pointer"}
                  transition={
                    "background-color 120ms ease, transform 120ms ease"
                  }
                  _hover={isBlocked ? undefined : { bg: "bg.subtle" }}
                  _active={isBlocked ? undefined : { transform: "scale(0.98)" }}
                  onClick={
                    isBlocked
                      ? undefined
                      : () => {
                          void navigate({ to: item.to });
                        }
                  }
                >
                  <NavFlagBadge flag={item.flag} />

                  <Icon size={48} />

                  <VStack align={"center"}>
                    <P fontSize={"sm"} textAlign={"center"} lineClamp={1}>
                      {item.title}
                    </P>
                    <P
                      fontSize={"xs"}
                      color={"fg.subtle"}
                      textAlign={"center"}
                      lineClamp={1}
                    >
                      {item.subtitle}
                    </P>
                  </VStack>
                </VStack>
              );
            })}
          </AnimatedGrid>
        </VStack>

        <VStack w={{ base: "full", lg: "340px" }} flexShrink={0}>
          <EssAnnouncementsCard />
        </VStack>
      </AStack>
    </AppContentContainer>
  );
}
