// src/routes/ess/schedules.tsx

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
import { CalendarDotsIcon, ClockIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const SCHEDULE_SUMMARY = [
  { label: "Total Shift Minggu Ini", value: "5 hari", helper: "40 jam kerja" },
  { label: "Hari Libur", value: "2 hari", helper: "Sabtu & Minggu" },
  { label: "Shift Dominan", value: "Pagi", helper: "08:00 – 16:00 WIB" },
] as const;

const WEEKLY_SCHEDULES = [
  {
    id: "sch-1",
    day: "Senin",
    date: "29 Des 2026",
    shift: "Shift Pagi",
    hours: "08:00 – 16:00",
    location: "Kantor Pusat",
    colorPalette: "blue",
  },
  {
    id: "sch-2",
    day: "Selasa",
    date: "30 Des 2026",
    shift: "Shift Pagi",
    hours: "08:00 – 16:00",
    location: "Kantor Pusat",
    colorPalette: "blue",
  },
  {
    id: "sch-3",
    day: "Rabu",
    date: "31 Des 2026",
    shift: "Shift Siang",
    hours: "13:00 – 21:00",
    location: "Kantor Pusat",
    colorPalette: "orange",
  },
  {
    id: "sch-4",
    day: "Kamis",
    date: "1 Jan 2027",
    shift: "Libur Nasional",
    hours: "-",
    location: "-",
    colorPalette: "neutral",
  },
  {
    id: "sch-5",
    day: "Jumat",
    date: "2 Jan 2027",
    shift: "Shift Pagi",
    hours: "08:00 – 16:00",
    location: "Kantor Pusat",
    colorPalette: "blue",
  },
  {
    id: "sch-6",
    day: "Sabtu",
    date: "3 Jan 2027",
    shift: "Off",
    hours: "-",
    location: "-",
    colorPalette: "neutral",
  },
  {
    id: "sch-7",
    day: "Minggu",
    date: "4 Jan 2027",
    shift: "Off",
    hours: "-",
    location: "-",
    colorPalette: "neutral",
  },
] as const;

export const Route = createFileRoute("/ess/schedules")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Jadwal Saya"}</Heading>

          <P color={"fg.muted"}>
            {"Lihat jadwal shift dan jam kerja Anda minggu ini."}
          </P>
        </VStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {SCHEDULE_SUMMARY.map((item) => (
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
              <AppIcon icon={CalendarDotsIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Minggu Ini"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"29 Des 2026 – 4 Jan 2027 (dummy)"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {WEEKLY_SCHEDULES.map((item, index) => (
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
                  <VStack minW={"150px"}>
                    <P fontWeight={"medium"}>{item.day}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.date}
                    </P>
                  </VStack>

                  <HStack gap={2} align={"center"} minW={"140px"}>
                    <AppIcon icon={ClockIcon} color={"fg.subtle"} />

                    <P fontSize={"sm"}>{item.hours}</P>
                  </HStack>

                  <P fontSize={"sm"} color={"fg.muted"} minW={"120px"}>
                    {item.location}
                  </P>

                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.shift}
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
