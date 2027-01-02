// src/features/hr/pages/hr.dashboard.executive.page.tsx

import { BarChart } from "@/design-system/components/chart/bar-chart/bar-chart";
import { BarList } from "@/design-system/components/chart/bar-list/bar-list";
import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
import { LineChart } from "@/design-system/components/chart/line-chart/line-chart";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { useHrExecutiveDashboardQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function HrDashboardExecutivePage() {
  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Hooks
  const { data, isLoading } = useHrExecutiveDashboardQuery();

  // Derived Values
  const [payPrimary, paySecondary, payTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["teal", "purple"],
  );
  const payrollSeries = [
    { name: "pokok", color: payPrimary, label: "Gaji Pokok", stackId: "cost" },
    {
      name: "tunjangan",
      color: paySecondary,
      label: "Tunjangan & Lembur",
      stackId: "cost",
    },
    {
      name: "bpjs",
      color: payTertiary,
      label: "BPJS & Pajak",
      stackId: "cost",
    },
  ];

  const [hcPrimary, hcSecondary, hcTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["green", "red"],
  );
  const headcountSeries = [
    { name: "aktif", color: hcPrimary, label: "Total Aktif" },
    { name: "masuk", color: hcSecondary, label: "Masuk" },
    { name: "keluar", color: hcTertiary, label: "Keluar" },
  ];

  const [bhPrimary, bhSecondary] = pickChartSeriesColors(themeColorPalette, 2, [
    "orange",
  ]);
  const branchHealthSeries = [
    { name: "kehadiran", color: bhPrimary, label: "Kehadiran (%)" },
    { name: "lembur", color: bhSecondary, label: "Lembur (jam)" },
  ];

  const costPalette = pickChartSeriesColors(themeColorPalette, 4, [
    "teal",
    "orange",
    "purple",
  ]);
  const costBreakdownData = (data?.costBreakdown ?? []).map((seg, idx) => ({
    ...seg,
    color: costPalette[idx % costPalette.length],
  }));

  return (
    <AppContentContainer>
      <PageTitle
        title={"Owner & Eksekutif"}
        description={
          "Ringkasan biaya tenaga kerja, pertumbuhan organisasi, turnover, dan kesehatan cabang."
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
                    {"Total Biaya Payroll"}
                  </StatCard.Label>

                  <Badge
                    variant={"subtle"}
                    bg={"whiteAlpha.200"}
                    color={"white"}
                  >
                    {data.payrollMomPercent}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value color={"white"}>
                    {data.totalPayrollLabel}
                  </StatCard.Value>

                  <StatCard.Helper color={"whiteAlpha.800"}>
                    {`Bruto ${data.totalPayrollGrossLabel} • ${data.periodLabel}`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Sparkline
                    data={data.payrollTrend}
                    dataKey={"value"}
                    color={"white"}
                    width={"full"}
                    height={"36px"}
                  />
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Header>
                  <StatCard.Label>{"Headcount Aktif"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {data.headcountYoyPercent}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{String(data.headcountTotal)}</StatCard.Value>

                  <StatCard.Helper>
                    {`${data.newHires90d} masuk • ${data.exits90d} keluar (90 hari)`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Sparkline
                    data={data.headcountTrend}
                    dataKey={"value"}
                    color={`${themeColorPalette}.solid`}
                    width={"full"}
                    height={"36px"}
                  />
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Header>
                  <StatCard.Label>{"Turnover Rate (Q4)"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {"Sehat <3%"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{`${data.turnoverRate}%`}</StatCard.Value>

                  <StatCard.Helper>
                    {"Rata-rata industri sejenis 2,8%"}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(
                      100,
                      Math.round((data.turnoverRate / 5) * 100),
                    )}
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
                  <StatCard.Label>{"Rasio Karyawan Tetap"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {"Target 75%"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{`${data.permanentRatio}%`}</StatCard.Value>

                  <StatCard.Helper>
                    {`${data.permanentCount} PKWTT • ${data.nonPermanentCount} Kontrak/Magang`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(100, Math.round(data.permanentRatio))}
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

            {/* Row 2 — 6-Month Payroll Cost & Headcount vs Turnover */}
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
                    {"Biaya Payroll 6 Bulan Terakhir (Jt Rp)"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Komposisi gaji pokok, tunjangan/lembur, dan BPJS/pajak."}
                  </InfoTip>
                </HStack>

                <BarChart
                  data={data.payrollSixMonths}
                  series={payrollSeries}
                  xAxisKey={"month"}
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
                    {"Pertumbuhan Headcount vs Turnover"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Dinamika rekrutmen baru terhadap karyawan keluar."}
                  </InfoTip>
                </HStack>

                <LineChart
                  data={data.headcountVsTurnover}
                  series={headcountSeries}
                  xAxisKey={"month"}
                  height={"260px"}
                  showLegend={true}
                />
              </VStack>
            </SimpleGrid>

            {/* Row 3 — Labor Cost Breakdown & Branch Payroll Distribution */}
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
                    {"Komposisi Biaya Tenaga Kerja"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {`Distribusi beban periode ${data.periodLabel} (Jt Rp)`}
                  </InfoTip>
                </HStack>

                <DonutChart
                  data={costBreakdownData}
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
                    {"Biaya Payroll per Cabang (Jt Rp)"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Peringkat beban kompensasi tertinggi antar lokasi."}
                  </InfoTip>
                </HStack>

                <BarList
                  data={data.branchPayrollCost}
                  colorPalette={themeColorPalette}
                />
              </VStack>
            </SimpleGrid>

            {/* Row 4 — Branch Attendance vs Overtime & Executive Insights */}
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
                    {"Kehadiran vs Lembur per Cabang"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Mendeteksi unit dengan jam lembur tinggi vs kehadiran."}
                  </InfoTip>
                </HStack>

                <BarChart
                  data={data.branchAttendanceVsOvertime}
                  series={branchHealthSeries}
                  xAxisKey={"branch"}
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
                  <Heading size={"sm"}>{"Insight & Alert Eksekutif"}</Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Temuan penting yang perlu perhatian manajemen."}
                  </InfoTip>
                </HStack>

                <VStack gap={2} w={"full"}>
                  {data.insights.map((ins) => (
                    <VStack
                      key={ins.id}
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
                        <P fontWeight={"semibold"}>{ins.title}</P>

                        <Badge
                          variant={"subtle"}
                          colorPalette={"neutral"}
                          flexShrink={0}
                        >
                          {ins.metricLabel}
                        </Badge>
                      </HStack>

                      <P fontSize={"sm"} color={"fg.muted"}>
                        {ins.description}
                      </P>
                    </VStack>
                  ))}
                </VStack>
              </VStack>
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
