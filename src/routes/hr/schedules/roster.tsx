// src/routes/hr/schedules/roster.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { CalendarBlankIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Sen, 29 Des 2026",
    subtitle: "Pagi: 42 • Siang: 28 • Off: 58",
    meta: "128 total",
    status: "Terbit",
    colorPalette: "green",
  },
  {
    id: "2",
    title: "Sel, 30 Des 2026",
    subtitle: "Pagi: 40 • Siang: 30 • Off: 58",
    meta: "128 total",
    status: "Terbit",
    colorPalette: "green",
  },
  {
    id: "3",
    title: "Rab, 31 Des 2026",
    subtitle: "Pagi: 38 • Siang: 26 • Off: 64",
    meta: "128 total",
    status: "Draf",
    colorPalette: "orange",
  },
] as const;

export const Route = createFileRoute("/hr/schedules/roster")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Roster / Kalender"}</Heading>
          <P color={"fg.muted"}>
            {"Distribusi jadwal shift harian lintas unit."}
          </P>
        </VStack>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={CalendarBlankIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Jadwal Mingguan"}</P>
            </HStack>
            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>
          <Separator />
          <VStack>
            {ITEMS.map((item, idx) => (
              <VStack key={item.id}>
                {idx > 0 && <Separator />}
                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack minW={"220px"}>
                    <P fontWeight={"medium"}>{item.title}</P>
                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.subtitle}
                    </P>
                  </VStack>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {item.meta}
                  </P>
                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
