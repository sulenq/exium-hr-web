// src/routes/ess/requests/overtime.tsx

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
import { ClockCountdownIcon, PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const OVERTIME_SUMMARY = [
  { label: "Total Bulan Ini", value: "6 jam", helper: "3 pengajuan" },
  { label: "Disetujui", value: "4 jam", helper: "Siap masuk payroll" },
  { label: "Menunggu", value: "2 jam", helper: "Review atasan" },
] as const;

const OVERTIME_REQUESTS = [
  {
    id: "ot-1",
    date: "Sen, 29 Des 2026",
    timeRange: "16:30 – 18:30",
    duration: "2 jam",
    note: "Penyelesaian laporan bulanan",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "ot-2",
    date: "Rab, 17 Des 2026",
    timeRange: "16:00 – 18:00",
    duration: "2 jam",
    note: "Backup operasional unit",
    status: "Disetujui",
    colorPalette: "green",
  },
  {
    id: "ot-3",
    date: "Kam, 4 Des 2026",
    timeRange: "16:00 – 18:00",
    duration: "2 jam",
    note: "Migrasi data internal",
    status: "Disetujui",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/ess/requests/overtime")({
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
            <Heading size={"xl"}>{"Lembur"}</Heading>

            <P color={"fg.muted"}>
              {"Ajukan jam lembur dan pantau riwayat persetujuannya."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Ajukan Lembur"}
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {OVERTIME_SUMMARY.map((item) => (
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
              <AppIcon icon={ClockCountdownIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Riwayat Lembur"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {OVERTIME_REQUESTS.map((item, index) => (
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
                    <P fontWeight={"medium"}>{item.date}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.note}
                    </P>
                  </VStack>

                  <VStack minW={"140px"}>
                    <P fontSize={"sm"}>{item.timeRange}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.duration}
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

