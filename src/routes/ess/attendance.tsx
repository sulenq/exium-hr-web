// src/routes/ess/attendance.tsx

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
import {
  ClockIcon,
  FingerprintIcon,
  MapPinIcon,
  SignInIcon,
  SignOutIcon,
} from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const ATTENDANCE_SUMMARY = [
  {
    label: "Hadir Bulan Ini",
    value: "18 hari",
    helper: "Target 22 hari kerja",
  },
  { label: "Terlambat", value: "1 kali", helper: "Toleransi 3 kali / bulan" },
  { label: "Rata-rata Durasi", value: "8j 12m", helper: "Normal 8 jam / hari" },
] as const;

const ATTENDANCE_LOGS = [
  {
    id: "att-1",
    date: "Sen, 29 Des 2026",
    shift: "Shift Pagi",
    clockIn: "07:54",
    clockOut: "16:12",
    duration: "8j 18m",
    status: "Tepat Waktu",
    colorPalette: "green",
  },
  {
    id: "att-2",
    date: "Jum, 26 Des 2026",
    shift: "Shift Pagi",
    clockIn: "08:09",
    clockOut: "16:20",
    duration: "8j 11m",
    status: "Terlambat",
    colorPalette: "orange",
  },
  {
    id: "att-3",
    date: "Kam, 25 Des 2026",
    shift: "Libur Nasional",
    clockIn: "-",
    clockOut: "-",
    duration: "-",
    status: "Libur",
    colorPalette: "neutral",
  },
  {
    id: "att-4",
    date: "Rab, 24 Des 2026",
    shift: "Shift Pagi",
    clockIn: "07:48",
    clockOut: "16:05",
    duration: "8j 17m",
    status: "Tepat Waktu",
    colorPalette: "green",
  },
  {
    id: "att-5",
    date: "Sel, 23 Des 2026",
    shift: "Shift Pagi",
    clockIn: "07:58",
    clockOut: "16:01",
    duration: "8j 03m",
    status: "Tepat Waktu",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/ess/attendance")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [clockedIn, setClockedIn] = useState(false);

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Presensi"}</Heading>

          <P color={"fg.muted"}>
            {
              "Catat kehadiran masuk dan pulang serta pantau riwayat presensi Anda."
            }
          </P>
        </VStack>

        <VStack
          gap={4}
          p={5}
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
        >
          <HStack
            justify={"space-between"}
            align={"center"}
            flexWrap={"wrap"}
            gap={3}
          >
            <HStack gap={3} align={"center"}>
              <AppIcon icon={FingerprintIcon} color={"fg.muted"} />

              <VStack gap={1}>
                <P fontWeight={"semibold"}>{"Hari Ini • Shift Pagi"}</P>

                <P fontSize={"sm"} color={"fg.subtle"}>
                  {"08:00 – 16:00 • Kantor Pusat"}
                </P>
              </VStack>
            </HStack>

            <Badge
              variant={"subtle"}
              colorPalette={clockedIn ? "green" : "neutral"}
            >
              {clockedIn ? "Sedang Bekerja" : "Belum Clock In"}
            </Badge>
          </HStack>

          <Separator />

          <HStack
            justify={"space-between"}
            align={"center"}
            flexWrap={"wrap"}
            gap={3}
          >
            <HStack gap={4} flexWrap={"wrap"}>
              <HStack gap={2} align={"center"}>
                <AppIcon icon={ClockIcon} color={"fg.subtle"} />

                <P fontSize={"sm"} color={"fg.muted"}>
                  {clockedIn ? "Masuk: 08:00 WIB" : "Masuk: --:-- WIB"}
                </P>
              </HStack>

              <HStack gap={2} align={"center"}>
                <AppIcon icon={MapPinIcon} color={"fg.subtle"} />

                <P fontSize={"sm"} color={"fg.muted"}>
                  {"Dalam radius kantor (demo)"}
                </P>
              </HStack>
            </HStack>

            <Button
              primary={!clockedIn}
              variant={clockedIn ? "outline" : "solid"}
              onClick={() => setClockedIn((prev) => !prev)}
            >
              <AppIcon icon={clockedIn ? SignOutIcon : SignInIcon} />

              {clockedIn ? "Clock Out" : "Clock In"}
            </Button>
          </HStack>
        </VStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {ATTENDANCE_SUMMARY.map((item) => (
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
            <P fontWeight={"semibold"}>{"Riwayat Presensi Terakhir"}</P>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"5 hari terakhir (dummy)"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {ATTENDANCE_LOGS.map((log, index) => (
              <VStack key={log.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack minW={"160px"}>
                    <P fontWeight={"medium"}>{log.date}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {log.shift}
                    </P>
                  </VStack>

                  <HStack gap={6} flexWrap={"wrap"}>
                    <VStack minW={"64px"}>
                      <P fontSize={"xs"} color={"fg.subtle"}>
                        {"Masuk"}
                      </P>

                      <P fontSize={"sm"} fontWeight={"medium"}>
                        {log.clockIn}
                      </P>
                    </VStack>

                    <VStack minW={"64px"}>
                      <P fontSize={"xs"} color={"fg.subtle"}>
                        {"Pulang"}
                      </P>

                      <P fontSize={"sm"} fontWeight={"medium"}>
                        {log.clockOut}
                      </P>
                    </VStack>

                    <VStack minW={"64px"}>
                      <P fontSize={"xs"} color={"fg.subtle"}>
                        {"Durasi"}
                      </P>

                      <P fontSize={"sm"}>{log.duration}</P>
                    </VStack>
                  </HStack>

                  <Badge variant={"subtle"} colorPalette={log.colorPalette}>
                    {log.status}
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
