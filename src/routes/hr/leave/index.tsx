// src/routes/hr/leave/index.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { CalendarCheckIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const STATS = [
  {
    label: "Pengajuan Menunggu",
    value: "5",
    helper: "Perlu tindakan HR/Atasan",
  },
  { label: "Sedang Cuti Hari Ini", value: "4", helper: "Karyawan aktif" },
  { label: "Disetujui Bulan Ini", value: "19", helper: "Cuti & izin" },
] as const;

const ITEMS = [
  {
    id: "1",
    title: "Alya Putri Rahma",
    subtitle: "Cuti Tahunan • 12 – 13 Jan 2027 (2 hari)",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "2",
    title: "Citra Lestari",
    subtitle: "Cuti Sakit • 29 Des 2026 (1 hari)",
    status: "Disetujui",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/hr/leave/")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Cuti & Izin"}</Heading>
          <P color={"fg.muted"}>
            {"Ringkasan pengajuan cuti dan izin karyawan."}
          </P>
        </VStack>
        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {STATS.map((s) => (
            <VStack
              key={s.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {s.label}
              </P>
              <Heading size={"lg"}>{s.value}</Heading>
              <P fontSize={"xs"} color={"fg.subtle"}>
                {s.helper}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={CalendarCheckIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Pengajuan Terbaru"}</P>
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
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
