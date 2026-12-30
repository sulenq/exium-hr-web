// src/routes/ess/notifications.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { BellIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_NOTIFICATION_ITEMS } from "@/shared/constants/dummy-data/ess/notifications.dummy";

export const Route = createFileRoute("/ess/notifications")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Notifikasi"}
          description={
            "Pembaruan terkait presensi, jadwal, pengajuan, dan penggajian."
          }
        />

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={BellIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Daftar Notifikasi"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {DUMMY_NOTIFICATION_ITEMS.map((item, index) => (
              <VStack key={item.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={4}
                  justify={"space-between"}
                  align={"start"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack gap={1} flex={1} minW={"220px"}>
                    <HStack gap={2} align={"center"} flexWrap={"wrap"}>
                      <P fontWeight={"medium"}>{item.title}</P>

                      {item.unread && (
                        <Badge variant={"subtle"} colorPalette={"blue"}>
                          {"Baru"}
                        </Badge>
                      )}
                    </HStack>

                    <P fontSize={"sm"} color={"fg.muted"}>
                      {item.description}
                    </P>
                  </VStack>

                  <P fontSize={"xs"} color={"fg.subtle"}>
                    {item.time}
                  </P>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
