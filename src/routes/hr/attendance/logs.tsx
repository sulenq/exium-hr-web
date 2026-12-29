// src/routes/hr/attendance/logs.tsx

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
import { ClockIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Alya Putri Rahma",
    subtitle: "29 Des 2026 • 07:54 – 16:12",
    meta: "8j 18m",
    status: "Valid",
    colorPalette: "green",
  },
  {
    id: "2",
    title: "Budi Santoso",
    subtitle: "29 Des 2026 • 08:11 – 16:25",
    meta: "8j 14m",
    status: "Terlambat",
    colorPalette: "orange",
  },
  {
    id: "3",
    title: "Dimas Saputra",
    subtitle: "29 Des 2026 • 07:59 – 16:04",
    meta: "8j 05m",
    status: "Valid",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/hr/attendance/logs")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Log Presensi"}</Heading>
          <P color={"fg.muted"}>
            {"Catatan mentah clock-in dan clock-out karyawan."}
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
              <AppIcon icon={ClockIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Riwayat Log"}</P>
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
