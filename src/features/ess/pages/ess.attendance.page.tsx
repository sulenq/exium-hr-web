// src/features/ess/pages/ess.attendance.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import {
  ClockIcon,
  IdentificationBadgeIcon,
  MapPinIcon,
  SignInIcon,
  SignOutIcon,
} from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useState } from "react";
import {
  DUMMY_ATTENDANCE_SUMMARY,
  DUMMY_ATTENDANCE_LOGS,
} from "@/shared/constants/dummy-data/ess/attendance.dummy";

const ATTENDANCE_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_ATTENDANCE_LOGS)[number]
>[] = [
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "minmax(170px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "shift",
    th: "Shift",
    accessor: "shift",
    sortable: true,
    width: "150px",
  },
  {
    key: "clockIn",
    th: "Masuk",
    accessor: "clockIn",
    dataType: "time",
    sortable: true,
    align: "center",
    width: "100px",
  },
  {
    key: "clockOut",
    th: "Pulang",
    accessor: "clockOut",
    dataType: "time",
    sortable: true,
    align: "center",
    width: "100px",
  },
  {
    key: "duration",
    th: "Durasi",
    accessor: "durationMinutes",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "110px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{row.durationLabel}</P>
    ),
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    sortable: true,
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function EssAttendancePage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [clockedIn, setClockedIn] = useState(false);

  return (
    <AppContentContainer>
      <PageTitle
        title={"Presensi"}
        description={
          "Catat kehadiran masuk dan pulang serta pantau riwayat presensi Anda."
        }
      />

      <VStack flex={1} gap={4}>
        <VStack gap={4} p={5} rounded={radii.container} bg={"bg.body"}>
          <HStack align={"start"} gap={3}>
            <AppIcon icon={IdentificationBadgeIcon} color={"fg.muted"} mt={2} />

            <HStack
              flex={1}
              wrap={"wrap"}
              align={"center"}
              justify={"space-between"}
              gap={3}
            >
              <VStack gap={1}>
                <P fontWeight={"semibold"}>{"Hari Ini • Shift Pagi"}</P>

                <P fontSize={"sm"} color={"fg.subtle"}>
                  {"08:00 – 16:00 • Kantor Pusat"}
                </P>
              </VStack>

              <Badge
                variant={"subtle"}
                colorPalette={clockedIn ? "green" : "neutral"}
              >
                {clockedIn ? "Sedang Bekerja" : "Belum Clock In"}
              </Badge>
            </HStack>
          </HStack>

          <Separator />

          <HStack
            justify={"space-between"}
            align={"center"}
            flexWrap={"wrap"}
            gap={4}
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

        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {DUMMY_ATTENDANCE_SUMMARY.map((item) => (
            <StatCard.Root key={item.label}>
              <StatCard.Header>
                <StatCard.Label>{item.label}</StatCard.Label>

                {item.badge && (
                  <Badge
                    variant={"subtle"}
                    colorPalette={item.badgeColorPalette ?? "neutral"}
                  >
                    {item.badge}
                  </Badge>
                )}
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value
                  primary={item.primary}
                  colorPalette={item.valueColorPalette}
                >
                  {item.value}
                </StatCard.Value>

                {item.helper && (
                  <StatCard.Helper>{item.helper}</StatCard.Helper>
                )}
              </StatCard.Body>

              {(item.progress !== undefined || item.trend) && (
                <StatCard.Footer flexDir={"column"} align={"stretch"} gap={2}>
                  {item.progress !== undefined && (
                    <Progress.Root
                      value={item.progress}
                      colorPalette={item.progressColorPalette ?? "blue"}
                      w={"full"}
                    >
                      <Progress.Track>
                        <Progress.Range />
                      </Progress.Track>
                    </Progress.Root>
                  )}

                  {item.trend && (
                    <Sparkline
                      data={[...item.trend]}
                      dataKey={"value"}
                      color={item.trendColor}
                      width={"full"}
                      height={"36px"}
                    />
                  )}
                </StatCard.Footer>
              )}
            </StatCard.Root>
          ))}
        </SimpleGrid>

        <VStack
          flex={1}
          minH={0}
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={DUMMY_ATTENDANCE_LOGS}
            columns={ATTENDANCE_COLUMNS}
            getRowDim={(row) => row.status === "Libur"}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_ATTENDANCE_LOGS.length}
            totalData={DUMMY_ATTENDANCE_LOGS.length}
          />
        </VStack>
      </VStack>
    </AppContentContainer>
  );
}
