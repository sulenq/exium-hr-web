// src/features/ess/pages/ess.home.page.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AnimatedGrid } from "@/design-system/components/layout/grid/animated-grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { AttendanceQuickActionCard } from "@/features/ess/components/attendance-quick-action-card";
import { ESS_SERVICES } from "@/features/ess/constants/ess-services.constant";
import { PageTitle } from "@/features/shared/components/page-title";
import { useNavigate } from "@tanstack/react-router";

export function EssHomePage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { user } = useAuthSession();
  const navigate = useNavigate();

  return (
    <AppContentContainer>
      <PageTitle
        title={user?.name ? `Halo, ${user.name}` : "Portal Karyawan"}
        description={"Akses cepat presensi dan layanan mandiri karyawan."}
      />

      <AttendanceQuickActionCard />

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
              transition={"background-color 120ms ease, transform 120ms ease"}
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
    </AppContentContainer>
  );
}
