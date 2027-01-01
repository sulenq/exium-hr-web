// src/features/hr/pages/hr.dashboard.executive.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { BarChart } from "@/design-system/components/chart/bar-chart/bar-chart";
import { BarList } from "@/design-system/components/chart/bar-list/bar-list";
import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
import { LineChart } from "@/design-system/components/chart/line-chart/line-chart";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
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
import { useHrExecutiveDashboardQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";

export function HrDashboardExecutivePage() {
  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Hooks
  const { data, isLoading } = useHrExecutiveDashboardQuery();

  // Derived Values
  const payrollSeries = [
    {
      name: "pokok",
      color: `${themeColorPalette}.solid`,
      label: "Gaji Pokok",
      stackId: "cost",
    },
    {
      name: "tunjangan",
      color: `${themeColorPalette}.400`,
      label: "Tunjangan & Lembur",
      stackId: "cost",
    },
    {
      name: "bpjs",
      color: `${themeColorPalette}.200`,
      label: "BPJS & Pajak",
      stackId: "cost",
    },
  ];

  const headcountSeries = [
    {
      name: "aktif",
      color: `${themeColorPalette}.solid`,
      label: "Total Aktif",
    },
    { name: "masuk", color: `${themeColorPalette}.400`, label: "Masuk" },
    { name: "keluar", color: "neutral.emphasized", label: "Keluar" },
  ];

  const branchHealthSeries = [
    {
      name: "kehadiran",
      color: `${themeColorPalette}.solid`,
      label: "Kehadiran (%)",
    },
    {
      name: "lembur",
      color: `${themeColorPalette}.300`,
      label: "Lembur (jam)",
    },
  ];

  const costBreakdownData = (data?.costBreakdown ?? []).map((seg, idx) => {
    const tonalSteps = [
      `${themeColorPalette}.solid`,
      `${themeColorPalette}.400`,
      `${themeColorPalette}.200`,
      "neutral.emphasized",
    ];
    return {
      ...seg,
      color: tonalSteps[idx % tonalSteps.length],
    };
  });

  return (
    <AppContentContainer>
      <PageTitle
        title={"Owner & Eksekutif"}
        description={
          "Ringkasan biaya tenaga kerja, pertumbuhan organisasi, turnover, dan kesehatan cabang."
        }
        actions={
          <HStack gap={2} flexWrap={"wrap"}>
            <NavLink to={"/hr/dashboard"} asChild={true}>
              <Button variant={"outline"}>{"Operasional HR"}</Button>
            </NavLink>

            <NavLink to={"/hr/dashboard/operations"} asChild={true}>
              <Button variant={"outline"}>{"Site & Patroli"}</Button>
            </NavLink>
          </HStack>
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

                  <Badge variant={"subtle"} colorPalette={"green"}>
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

                  <Badge variant={"subtle"} colorPalette={"green"}>
                    {"Sehat <3%"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value colorPalette={"green"}>
                    {`${data.turnoverRate}%`}
                  </StatCard.Value>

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
                    colorPalette={"green"}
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

                  <Badge variant={"subtle"} colorPalette={"blue"}>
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
                    colorPalette={"blue"}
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
                <VStack gap={1}>
                  <Heading size={"sm"}>
                    {"Biaya Payroll 6 Bulan Terakhir (Jt Rp)"}
                  </Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Komposisi gaji pokok, tunjangan/lembur, dan BPJS/pajak."}
                  </P>
                </VStack>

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
                <VStack gap={1}>
                  <Heading size={"sm"}>
                    {"Pertumbuhan Headcount vs Turnover"}
                  </Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Dinamika rekrutmen baru terhadap karyawan keluar."}
                  </P>
                </VStack>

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
                <VStack gap={1}>
                  <Heading size={"sm"}>
                    {"Komposisi Biaya Tenaga Kerja"}
                  </Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`Distribusi beban periode ${data.periodLabel} (Jt Rp)`}
                  </P>
                </VStack>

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
                <VStack gap={1}>
                  <Heading size={"sm"}>
                    {"Biaya Payroll per Cabang (Jt Rp)"}
                  </Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Peringkat beban kompensasi tertinggi antar lokasi."}
                  </P>
                </VStack>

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
                <VStack gap={1}>
                  <Heading size={"sm"}>
                    {"Kehadiran vs Lembur per Cabang"}
                  </Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Mendeteksi unit dengan jam lembur tinggi vs kehadiran."}
                  </P>
                </VStack>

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
                <VStack gap={1}>
                  <Heading size={"sm"}>{"Insight & Alert Eksekutif"}</Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Temuan penting yang perlu perhatian manajemen."}
                  </P>
                </VStack>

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
                          colorPalette={
                            ins.severity === "warning"
                              ? "orange"
                              : ins.severity === "success"
                                ? "green"
                                : "blue"
                          }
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
