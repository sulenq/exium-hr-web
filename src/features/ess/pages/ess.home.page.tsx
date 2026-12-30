// src/features/ess/pages/ess.home.page.tsx

import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { AnimatedGrid } from "@/design-system/components/layout/grid/animated-grid";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { AttendanceQuickActionCard } from "@/features/ess/components/attendance-quick-action-card";
import { EssAnnouncementsWidget } from "@/features/ess/components/ess-announcements-widget";
import { ESS_SERVICES } from "@/features/ess/constants/ess-services.constant";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { DUMMY_ESS_HOME_STATS } from "@/shared/constants/dummy-data/ess/home-stats.dummy";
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

      <AttendanceQuickActionCard />

      <SimpleGrid minChildWidth={"200px"} gap={2} w={"full"}>
        {DUMMY_ESS_HOME_STATS.map((item) => (
          <StatCard
            key={item.label}
            label={item.label}
            value={item.value}
            helper={item.helper}
          />
        ))}
      </SimpleGrid>

      <HStack
        align={"start"}
        flexDir={{ base: "column", lg: "row" }}
        gap={4}
        w={"full"}
      >
        <VStack flex={1} minW={0} w={"full"} gap={2}>
          <AnimatedGrid minChildWidth={104} gap={2} w={"full"}>
            {ESS_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <VStack
                  key={item.id}
                  data-flip-id={item.id}
                  as={"button"}
                  align={"center"}
                  justify={"start"}
                  gap={2}
                  px={2}
                  py={3}
                  rounded={radii.container}
                  bg={"bg.body"}
                  cursor={"pointer"}
                  transition={
                    "background-color 120ms ease, transform 120ms ease"
                  }
                  _hover={{ bg: "bg.subtle" }}
                  _active={{ transform: "scale(0.98)" }}
                  onClick={() => {
                    void navigate({ to: item.to });
                  }}
                >
                  <Icon size={48} />

                  <VStack align={"center"}>
                    <P
                      fontSize={"sm"}
                      fontWeight={"semibold"}
                      textAlign={"center"}
                      lineClamp={1}
                    >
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
          <EssAnnouncementsWidget />
        </VStack>
      </HStack>
    </AppContentContainer>
  );
}
