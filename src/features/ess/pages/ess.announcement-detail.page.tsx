// src/features/ess/pages/ess.announcement-detail.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { EssAnnouncementDetailPageProps } from "@/features/ess/types/ess-announcement-detail.type";
import { DUMMY_ESS_ANNOUNCEMENTS_ITEMS } from "@/shared/constants/dummy-data/ess/announcements.dummy";
import {
  ArrowLeftIcon,
  CalendarBlankIcon,
  ClockIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

export function EssAnnouncementDetailPage(
  props: EssAnnouncementDetailPageProps,
) {
  // Props
  const { announcementId } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const navigate = useNavigate();

  // Derived Values
  const item =
    DUMMY_ESS_ANNOUNCEMENTS_ITEMS.find(
      (entry) => entry.id === announcementId,
    ) ?? null;

  if (!item) {
    return (
      <AppContentContainer gap={4}>
        <Button
          variant={"ghost"}
          w={"fit-content"}
          onClick={() => {
            void navigate({ to: "/ess/home/announcements" });
          }}
        >
          <AppIcon icon={ArrowLeftIcon} />
          {"Kembali ke Pengumuman"}
        </Button>

        <VStack p={6} gap={2} rounded={radii.container} bg={"bg.body"}>
          <Heading size={"md"}>{"Pengumuman tidak ditemukan"}</Heading>
          <P color={"fg.subtle"}>
            {"Konten mungkin sudah diarsipkan atau tautannya tidak valid."}
          </P>
        </VStack>
      </AppContentContainer>
    );
  }

  return (
    <AppContentContainer gap={4}>
      <HStack w={"full"}>
        <Button
          variant={"ghost"}
          onClick={() => {
            void navigate({ to: "/ess/home" });
          }}
        >
          <AppIcon icon={ArrowLeftIcon} />
          {"Kembali"}
        </Button>
      </HStack>

      <VStack
        gap={6}
        p={{ base: 5, md: 8 }}
        w={"full"}
        maxW={"760px"}
        mx={"auto"}
        rounded={radii.container}
        bg={"bg.body"}
      >
        {/* Article header */}
        <VStack gap={3} w={"full"}>
          <HStack gap={2} align={"center"} wrap={"wrap"}>
            <Badge variant={"subtle"} colorPalette={item.colorPalette}>
              {item.tag}
            </Badge>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {item.audience}
            </P>
          </HStack>

          <Heading
            size={"2xl"}
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight={"semibold"}
            lineHeight={1.2}
          >
            {item.title}
          </Heading>

          <P color={"fg.muted"} lineHeight={1.6}>
            {item.excerpt}
          </P>

          <HStack gap={4} wrap={"wrap"} color={"fg.subtle"}>
            <HStack gap={1} align={"center"}>
              <AppIcon icon={UserIcon} size={"sm"} />
              <P fontSize={"sm"}>{item.author}</P>
            </HStack>

            <HStack gap={1} align={"center"}>
              <AppIcon icon={CalendarBlankIcon} size={"sm"} />
              <P fontSize={"sm"}>{item.dateLabel}</P>
            </HStack>

            <HStack gap={1} align={"center"}>
              <AppIcon icon={ClockIcon} size={"sm"} />
              <P fontSize={"sm"}>{item.readTime}</P>
            </HStack>
          </HStack>
        </VStack>

        <Separator />

        {/* Rich content body — ready to swap with sanitized rich-editor renderer */}
        <VStack gap={4} w={"full"}>
          {item.content.map((block, index) => {
            if (block.type === "heading") {
              return (
                <Heading
                  key={`block-${index}`}
                  size={"md"}
                  fontWeight={"semibold"}
                  pt={2}
                >
                  {block.text}
                </Heading>
              );
            }

            if (block.type === "list") {
              return (
                <Box
                  key={`block-${index}`}
                  as={"ul"}
                  pl={5}
                  display={"flex"}
                  flexDir={"column"}
                  gap={2}
                  color={"fg"}
                  listStyleType={"disc"}
                >
                  {block.items?.map((line) => (
                    <Box key={line} as={"li"} lineHeight={1.7}>
                      <P>{line}</P>
                    </Box>
                  ))}
                </Box>
              );
            }

            return (
              <P key={`block-${index}`} lineHeight={1.75} color={"fg"}>
                {block.text}
              </P>
            );
          })}
        </VStack>
      </VStack>
    </AppContentContainer>
  );
}
