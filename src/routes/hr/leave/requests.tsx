// src/routes/hr/leave/requests.tsx

import { Button } from "@/design-system/components/button/button/button";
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
import { CalendarPlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Alya Putri Rahma",
    subtitle: "Cuti Tahunan • 12 – 13 Jan 2027",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "2",
    title: "Budi Santoso",
    subtitle: "Izin Keperluan Keluarga • 5 Jan 2027",
    status: "Menunggu",
    colorPalette: "orange",
  },
] as const;

export const Route = createFileRoute("/hr/leave/requests")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Pengajuan Cuti"}</Heading>
          <P color={"fg.muted"}>
            {"Antrean persetujuan cuti dan izin karyawan."}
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
              <AppIcon icon={CalendarPlusIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Daftar Pengajuan"}</P>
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
                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>
                  <HStack gap={2}>
                    <Button variant={"outline"} size={"sm"}>
                      {"Tolak"}
                    </Button>
                    <Button primary={true} size={"sm"}>
                      {"Setujui"}
                    </Button>
                  </HStack>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
