// src/features/ess/components/ess-announcements-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DUMMY_ESS_ANNOUNCEMENTS_ITEMS } from "@/shared/constants/dummy-data/ess/announcements.dummy";
import { ArrowRightIcon, MegaphoneIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { Fragment } from "react";

export const EssAnnouncementsCard = () => {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const navigate = useNavigate();

  return (
    <Container.Root rounded={radii.container} bg={"bg.body"} overflow={"clip"}>
      <Container.Header
        justify={"space-between"}
        align={"center"}
        gap={2}
        pr={2}
      >
        <HStack gap={2} align={"center"}>
          <AppIcon icon={MegaphoneIcon} color={"fg.muted"} />

          <P fontWeight={"semibold"}>{"Pengumuman"}</P>
        </HStack>

        <Button
          variant={"ghost"}
          pr={3}
          color={"fg.muted"}
          onClick={() => {
            void navigate({ to: "/ess/home/announcements" });
          }}
        >
          {"Lihat semua"}
          <AppIcon icon={ArrowRightIcon} size={"xs"} />
        </Button>
      </Container.Header>

      <Separator />

      <Container.Body p={2} gap={2} bg={"transparent"} rounded={0}>
        {DUMMY_ESS_ANNOUNCEMENTS_ITEMS.map((item, idx) => (
          <Fragment key={item.id}>
            {idx > 0 && <Separator />}

            <VStack
              as={"button"}
              align={"start"}
              textAlign={"left"}
              gap={1}
              w={"full"}
              p={3}
              rounded={radii.component}
              cursor={"pointer"}
              transition={"background-color 120ms ease"}
              _hover={{ bg: "bg.subtle" }}
              onClick={() => {
                void navigate({
                  to: "/ess/home/announcements/$announcementId",
                  params: { announcementId: item.id },
                });
              }}
            >
              <HStack
                justify={"space-between"}
                align={"center"}
                gap={2}
                w={"full"}
              >
                <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                  {item.tag}
                </Badge>

                <P fontSize={"xs"} color={"fg.subtle"}>
                  {item.dateLabel}
                </P>
              </HStack>

              <P fontSize={"sm"} fontWeight={"medium"} lineClamp={2}>
                {item.title}
              </P>

              <P fontSize={"xs"} color={"fg.subtle"} lineClamp={1}>
                {item.audience}
              </P>
            </VStack>
          </Fragment>
        ))}
      </Container.Body>
    </Container.Root>
  );
};
