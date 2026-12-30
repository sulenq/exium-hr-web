// src/routes/ess/requests/leave.tsx

import { Button } from "@/design-system/components/button/button/button";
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
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { CalendarCheckIcon, PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const LEAVE_QUOTAS = [
  { label: "Cuti Tahunan", value: "8 hari", helper: "Dari kuota 12 hari" },
  { label: "Cuti Sakit", value: "2 hari", helper: "Digunakan tahun ini" },
  { label: "Menunggu Persetujuan", value: "1 pengajuan", helper: "Tahunan" },
] as const;

const LEAVE_REQUESTS = [
  {
    id: "lv-1",
    type: "Cuti Tahunan",
    dateRange: "12 – 13 Jan 2027",
    days: "2 hari",
    reason: "Urusan keluarga",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "lv-2",
    type: "Cuti Sakit",
    dateRange: "10 Des 2026",
    days: "1 hari",
    reason: "Pemeriksaan dokter",
    status: "Disetujui",
    colorPalette: "green",
  },
  {
    id: "lv-3",
    type: "Izin Keperluan Khusus",
    dateRange: "28 Nov 2026",
    days: "1 hari",
    reason: "Acara pernikahan saudara",
    status: "Disetujui",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/ess/requests/leave")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Cuti & Izin"}</Heading>

            <P color={"fg.muted"}>
              {"Ajukan cuti atau izin dan pantau status persetujuannya."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Ajukan Cuti"}
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {LEAVE_QUOTAS.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {item.label}
              </P>

              <Heading size={"lg"}>{item.value}</Heading>

              <P fontSize={"xs"} color={"fg.subtle"}>
                {item.helper}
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

              <P fontWeight={"semibold"}>{"Riwayat Pengajuan"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {LEAVE_REQUESTS.map((item, index) => (
              <VStack key={item.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack minW={"180px"}>
                    <P fontWeight={"medium"}>{item.type}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.reason}
                    </P>
                  </VStack>

                  <VStack minW={"140px"}>
                    <P fontSize={"sm"}>{item.dateRange}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.days}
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
    </EssAppShell>
  );
}

