// src/features/hr/pages/hr.dashboard.operations.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
import { BarChart } from "@/design-system/components/chart/bar-chart/bar-chart";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { useHrOperationsDashboardQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  WarningIcon,
} from "@phosphor-icons/react";

export function HrDashboardOperationsPage() {
  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Hooks
  const { data, isLoading } = useHrOperationsDashboardQuery();

  // Derived Values
  const [sitePrimary, siteSecondary, siteTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["orange", "red"],
  );
  const siteAttendanceSeries = [
    { name: "hadir", color: sitePrimary, label: "Hadir", stackId: "slot" },
    {
      name: "telat",
      color: siteSecondary,
      label: "Terlambat",
      stackId: "slot",
    },
    { name: "kosong", color: siteTertiary, label: "Kosong", stackId: "slot" },
  ];

  const patrolTrendSeries = [
    { name: "terjadwal", color: "neutral.emphasized", label: "Terjadwal" },
    { name: "selesai", color: `${themeColorPalette}.solid`, label: "Selesai" },
  ];
  const coverageRate =
    data && data.totalShiftSlots > 0
      ? Math.round((data.filledShiftSlots / data.totalShiftSlots) * 1000) / 10
      : 0;
  const openSlots = data ? data.totalShiftSlots - data.filledShiftSlots : 0;
  const patrolRate =
    data && data.patrolTotal > 0
      ? Math.round((data.patrolCompleted / data.patrolTotal) * 100)
      : 0;
  const relieverPct =
    data && data.relieversTotal > 0
      ? Math.round((data.relieversAssigned / data.relieversTotal) * 100)
      : 0;

  return (
    <AppContentContainer>
      <PageTitle
        title={"Site & Patroli"}
        description={
          "Monitoring coverage shift per client site, kepatuhan patroli, dan kesiapan reliever."
        }
      />

      <VStack flex={1} gap={2} w={"full"}>
        {isLoading && (
          <VStack gap={2} w={"full"}>
            <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
              <Skeleton h={"160px"} w={"full"} rounded={radii.container} />

              <Skeleton h={"160px"} w={"full"} rounded={radii.container} />

              <Skeleton h={"160px"} w={"full"} rounded={radii.container} />

              <Skeleton h={"160px"} w={"full"} rounded={radii.container} />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <Skeleton h={"320px"} w={"full"} rounded={radii.container} />

              <Skeleton h={"320px"} w={"full"} rounded={radii.container} />
            </SimpleGrid>
          </VStack>
        )}

        {!isLoading && data && (
          <>
            {/* Row 1 — Consistent StatCards (every card has a 36px footer slot) */}
            <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
              <StatCard.Root variant={"solid"} primary={true}>
                <StatCard.Header>
                  <StatCard.Label color={"whiteAlpha.900"}>
                    {"Site Client Aktif"}
                  </StatCard.Label>

                  <Badge
                    variant={"subtle"}
                    bg={"whiteAlpha.200"}
                    color={"white"}
                  >
                    {`${data.onlineSitesPercent}% Online`}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value color={"white"}>
                    {String(data.activeSites)}
                  </StatCard.Value>

                  <StatCard.Helper color={"whiteAlpha.800"}>
                    {`${data.sitesOnSla} sesuai SLA • ${data.sitesNeedAttention} perlu cek`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Sparkline
                    data={data.siteTrend}
                    dataKey={"value"}
                    color={"white"}
                    width={"full"}
                    height={"36px"}
                  />
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Header>
                  <StatCard.Label>{"Coverage Shift Hari Ini"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {openSlots > 0 ? `${openSlots} Pos Kosong` : "Penuh"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{`${coverageRate}%`}</StatCard.Value>

                  <StatCard.Helper>
                    {`${data.filledShiftSlots} / ${data.totalShiftSlots} slot shift terisi`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(100, coverageRate)}
                    colorPalette={themeColorPalette}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Header>
                  <StatCard.Label>{"Progres Patroli"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {`${data.patrolCompleted} / ${data.patrolTotal} Titik`}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{`${patrolRate}%`}</StatCard.Value>

                  <StatCard.Helper>
                    {`${data.patrolTotal - data.patrolCompleted} checkpoint tersisa hari ini`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={patrolRate}
                    colorPalette={themeColorPalette}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Header>
                  <StatCard.Label>{"Reliever Siaga"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {`${data.relieversAssigned} Ditugaskan`}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{String(data.relieversTotal)}</StatCard.Value>

                  <StatCard.Helper>
                    {`${data.relieversTotal - data.relieversAssigned} personel siap mobilisasi`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={relieverPct}
                    colorPalette={themeColorPalette}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </StatCard.Footer>
              </StatCard.Root>
            </SimpleGrid>

            {/* Row 2 — Site Attendance Breakdown & Patrol Compliance Trend */}
            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <VStack
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                w={"full"}
              >
                <HStack align={"center"} gap={2} minW={0}>
                  <Heading size={"sm"}>
                    {"Status Kehadiran per Client Site"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Pantau pos kosong dan keterlambatan secara langsung."}
                  </InfoTip>
                </HStack>

                <BarChart
                  data={data.siteAttendanceBars}
                  series={siteAttendanceSeries}
                  xAxisKey={"site"}
                  height={"260px"}
                  showLegend={true}
                />
              </VStack>

              <VStack
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                w={"full"}
              >
                <HStack align={"center"} gap={2} minW={0}>
                  <Heading size={"sm"}>
                    {"Tren Kepatuhan Patroli 7 Hari"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Checkpoint selesai dibanding target terjadwal."}
                  </InfoTip>
                </HStack>

                <AreaChart
                  data={data.patrolComplianceTrend}
                  series={patrolTrendSeries}
                  xAxisKey={"day"}
                  height={"260px"}
                  showLegend={true}
                />
              </VStack>
            </SimpleGrid>

            {/* Row 3 — Site SLA Status List & Live Patrol Timeline */}
            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <VStack
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                w={"full"}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <HStack align={"center"} gap={2} minW={0}>
                    <Heading size={"sm"}>{"Status SLA Client Site"}</Heading>

                    <InfoTip
                      contentProps={{ maxW: "320px", px: 3, py: 2 }}
                      appIconProps={{ size: "sm", color: "fg.muted" }}
                    >
                      {"Rasio pemenuhan personel per lokasi operasional."}
                    </InfoTip>
                  </HStack>

                  <NavLink to={"/hr/schedules/relievers"} asChild={true}>
                    <Button variant={"outline"}>
                      {"Atur Reliever"}

                      <AppIcon icon={ArrowRightIcon} />
                    </Button>
                  </NavLink>
                </HStack>

                <VStack gap={2} w={"full"}>
                  {data.siteStatuses.map((site) => {
                    const pct =
                      site.totalSlots > 0
                        ? Math.round((site.filledSlots / site.totalSlots) * 100)
                        : 0;
                    return (
                      <VStack
                        key={site.id}
                        gap={2}
                        p={3}
                        rounded={radii.component}
                        bg={"bg.subtle"}
                        w={"full"}
                      >
                        <HStack
                          justify={"space-between"}
                          align={"center"}
                          gap={2}
                        >
                          <VStack flex={1} minW={0} gap={1}>
                            <P fontWeight={"semibold"} lineClamp={1}>
                              {site.name}
                            </P>

                            <P fontSize={"sm"} color={"fg.subtle"}>
                              {`${site.branch} • ${site.filledSlots} / ${site.totalSlots} personel`}
                            </P>
                          </VStack>

                          <Badge
                            variant={"subtle"}
                            colorPalette={"neutral"}
                            flexShrink={0}
                          >
                            {site.slaLabel}
                          </Badge>
                        </HStack>

                        <Progress.Root
                          value={pct}
                          colorPalette={themeColorPalette}
                          w={"full"}
                        >
                          <Progress.Track>
                            <Progress.Range />
                          </Progress.Track>
                        </Progress.Root>
                      </VStack>
                    );
                  })}
                </VStack>
              </VStack>

              <VStack
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                w={"full"}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <HStack align={"center"} gap={2} minW={0}>
                    <Heading size={"sm"}>
                      {"Aktivitas Patroli & Insiden"}
                    </Heading>

                    <InfoTip
                      contentProps={{ maxW: "320px", px: 3, py: 2 }}
                      appIconProps={{ size: "sm", color: "fg.muted" }}
                    >
                      {"Laporan checkpoint terbaru dari tim lapangan."}
                    </InfoTip>
                  </HStack>

                  <NavLink to={"/hr/attendance/patrol"} asChild={true}>
                    <Button variant={"outline"}>{"Detail Patroli"}</Button>
                  </NavLink>
                </HStack>

                <Timeline.Root>
                  {data.patrolFeed.map((item) => {
                    const icon =
                      item.status === "incident"
                        ? WarningIcon
                        : item.status === "done"
                          ? CheckCircleIcon
                          : ClockIcon;
                    return (
                      <Timeline.Item key={item.id}>
                        <Timeline.Connector>
                          <Timeline.Separator />

                          <Timeline.Indicator
                            bg={`${item.colorPalette}.subtle`}
                            color={`${item.colorPalette}.fg`}
                          >
                            <AppIcon icon={icon} />
                          </Timeline.Indicator>
                        </Timeline.Connector>

                        <Timeline.Content pb={4}>
                          <HStack
                            justify={"space-between"}
                            align={"center"}
                            gap={2}
                            flexWrap={"wrap"}
                          >
                            <Timeline.Title>{item.siteName}</Timeline.Title>

                            <Badge
                              variant={"subtle"}
                              colorPalette={item.colorPalette}
                            >
                              {item.statusLabel}
                            </Badge>
                          </HStack>

                          <Timeline.Description>
                            {`${item.checkpoint} • ${item.timeLabel}`}
                          </Timeline.Description>

                          <P fontSize={"sm"} color={"fg.muted"} mt={1}>
                            {`Petugas: ${item.officerName}`}
                          </P>
                        </Timeline.Content>
                      </Timeline.Item>
                    );
                  })}
                </Timeline.Root>
              </VStack>
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
