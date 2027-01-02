// src/features/hr/pages/hr.dashboard.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
import { BarList } from "@/design-system/components/chart/bar-list/bar-list";
import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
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
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { useHrDashboardSummaryQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { isEmptyArray } from "@/shared/utils/data/array";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CircleIcon,
  ClockIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

export function HrDashboardPage() {
  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Hooks
  const { data: summary, isLoading } = useHrDashboardSummaryQuery();

  // States
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);

  // Derived Values
  const [attPrimary, attSecondary, attTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["orange", "teal"],
  );
  const attendanceSeries = [
    { name: "hadir", color: attPrimary, label: "Hadir" },
    { name: "terlambat", color: attSecondary, label: "Terlambat" },
    { name: "izin", color: attTertiary, label: "Izin / Cuti" },
  ];

  const compositionPalette = pickChartSeriesColors(themeColorPalette, 4, [
    "teal",
    "orange",
    "purple",
  ]);
  const compositionData = (summary?.employmentComposition ?? []).map(
    (seg, idx) => ({
      ...seg,
      color: compositionPalette[idx % compositionPalette.length],
    }),
  );
  const attendanceRate =
    summary && summary.activeEmployees > 0
      ? Math.round((summary.presentToday / summary.activeEmployees) * 1000) / 10
      : 0;

  const visibleApprovals = (summary?.pendingApprovalItems ?? []).filter(
    (item) => !resolvedIds.includes(item.id),
  );

  const pendingCount = summary
    ? Math.max(0, summary.pendingApprovals - resolvedIds.length)
    : 0;
  const processedCount = summary
    ? summary.approvalsProcessedToday + resolvedIds.length
    : 0;
  const totalApprovalsToday = summary
    ? summary.approvalsProcessedToday + summary.pendingApprovals
    : 0;
  const approvalProgress =
    totalApprovalsToday > 0
      ? Math.round((processedCount / totalApprovalsToday) * 100)
      : 100;

  return (
    <AppContentContainer>
      <PageTitle
        title={"Operasional HR"}
        description={
          "Pusat pantauan kehadiran harian, antrean persetujuan, kontrak, dan payroll aktif."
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

            <SimpleGrid columns={{ base: 1, lg: 3 }} gap={2} w={"full"}>
              <Skeleton h={"320px"} w={"full"} rounded={radii.container} />

              <Skeleton h={"320px"} w={"full"} rounded={radii.container} />

              <Skeleton h={"320px"} w={"full"} rounded={radii.container} />
            </SimpleGrid>
          </VStack>
        )}

        {!isLoading && summary && (
          <>
            {/* Row 1 — Consistent StatCards (every card has a 36px footer slot) */}
            <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
              <StatCard.Root variant={"solid"} primary={true}>
                <StatCard.Header>
                  <StatCard.Label>{"Karyawan Aktif"}</StatCard.Label>

                  <Badge
                    variant={"subtle"}
                    bg={`color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 18%, transparent)`}
                    color={`${themeColorPalette}.contrast`}
                  >
                    {"+3 MoM"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>
                    {String(summary.activeEmployees)}
                  </StatCard.Value>

                  <StatCard.Helper>
                    {`Hadir ${summary.presentToday} • Telat ${summary.lateToday} • Alpha ${summary.absentToday}`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Sparkline
                    data={summary.headcountTrend}
                    dataKey={"value"}
                    color={`${themeColorPalette}.contrast`}
                    width={"full"}
                    height={"36px"}
                  />
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root>
                <StatCard.Header>
                  <StatCard.Label>{"Tingkat Kehadiran"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {"Target 95%"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{`${attendanceRate}%`}</StatCard.Value>

                  <StatCard.Helper>
                    {`${summary.presentToday} dari ${summary.activeEmployees} karyawan hadir`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(100, attendanceRate)}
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
                  <StatCard.Label>{"Menunggu Persetujuan"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {pendingCount > 0 ? "Perlu Review" : "Tuntas"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>{String(pendingCount)}</StatCard.Value>

                  <StatCard.Helper>
                    {`${processedCount} / ${totalApprovalsToday} selesai • SLA <24 jam`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={approvalProgress}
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
                  <StatCard.Label>{"Kontrak Segera Habis"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {"<30 Hari"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value>
                    {String(summary.expiringContracts)}
                  </StatCard.Value>

                  <StatCard.Helper>
                    {`Payroll ${summary.activePayrollPeriod}: ${summary.activePayrollStatus}`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(100, summary.payrollProgressPercent)}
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

            {/* Row 2 — Attendance Trend & Employment Composition */}
            <SimpleGrid columns={{ base: 1, xl: 3 }} gap={2} w={"full"}>
              <VStack
                gridColumn={{ base: "auto", xl: "span 2" }}
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                w={"full"}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <HStack align={"center"} gap={2} minW={0}>
                    <Heading size={"sm"}>
                      {"Tren Kehadiran 7 Hari Terakhir"}
                    </Heading>

                    <InfoTip
                      contentProps={{ maxW: "320px", px: 3, py: 2 }}
                      appIconProps={{ size: "sm", color: "fg.muted" }}
                    >
                      {
                        "Perbandingan hadir tepat waktu, terlambat, dan izin/cuti."
                      }
                    </InfoTip>
                  </HStack>

                  <NavLink to={"/hr/attendance/logs"} asChild={true}>
                    <Button variant={"outline"}>
                      {"Log Presensi"}

                      <AppIcon icon={ArrowRightIcon} />
                    </Button>
                  </NavLink>
                </HStack>

                <AreaChart
                  data={summary.attendanceTrend}
                  series={attendanceSeries}
                  xAxisKey={"day"}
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
                  <Heading size={"sm"}>{"Komposisi Status Karyawan"}</Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {`Total ${summary.activeEmployees} personel aktif`}
                  </InfoTip>
                </HStack>

                <DonutChart
                  data={compositionData}
                  height={"260px"}
                  showLegend={true}
                />
              </VStack>
            </SimpleGrid>

            {/* Row 3 — Actionable Approval Queue & Contract/Document Reminders */}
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
                    <Heading size={"sm"}>
                      {"Antrean Persetujuan Terbaru"}
                    </Heading>

                    <InfoTip
                      contentProps={{ maxW: "320px", px: 3, py: 2 }}
                      appIconProps={{ size: "sm", color: "fg.muted" }}
                    >
                      {"Tindak lanjuti langsung tanpa berpindah halaman."}
                    </InfoTip>
                  </HStack>

                  <NavLink to={"/hr/leave/requests"} asChild={true}>
                    <Button variant={"outline"}>{"Semua Antrean"}</Button>
                  </NavLink>
                </HStack>

                {isEmptyArray(visibleApprovals) && (
                  <VStack
                    gap={1}
                    p={6}
                    rounded={radii.component}
                    bg={"bg.subtle"}
                    align={"center"}
                  >
                    <P fontWeight={"medium"}>{"Semua antrean sudah selesai"}</P>

                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Tidak ada pengajuan menunggu verifikasi saat ini."}
                    </P>
                  </VStack>
                )}

                {!isEmptyArray(visibleApprovals) && (
                  <VStack gap={2} w={"full"}>
                    {visibleApprovals.map((item) => (
                      <HStack
                        key={item.id}
                        justify={"space-between"}
                        align={"center"}
                        gap={3}
                        p={3}
                        rounded={radii.component}
                        bg={"bg.subtle"}
                        flexWrap={"wrap"}
                      >
                        <VStack flex={1} minW={"200px"} gap={1}>
                          <HrEmployeeUserCell
                            employeeId={item.employeeId}
                            name={item.employeeName}
                            subtitle={`${item.title} • ${item.meta}`}
                          />
                        </VStack>

                        <HStack gap={2} align={"center"} flexShrink={0}>
                          <Badge variant={"subtle"} colorPalette={"neutral"}>
                            {item.category}
                          </Badge>

                          <VerificationTrigger
                            modalKey={`hr-dash-verify-${item.id}`}
                            title={`Verifikasi ${item.category}`}
                            approveLabel={"Setujui"}
                            description={`${item.employeeName} • ${item.title}`}
                            onConfirm={async (decision) => {
                              setResolvedIds((prev) => [...prev, item.id]);
                              if (decision === "approve") {
                                toast.success(
                                  `${item.category} ${item.employeeName} disetujui.`,
                                );
                              } else {
                                toast.info(
                                  `${item.category} ${item.employeeName} ditolak.`,
                                );
                              }
                            }}
                          />
                        </HStack>
                      </HStack>
                    ))}
                  </VStack>
                )}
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
                      {"Pengingat Kontrak & Dokumen"}
                    </Heading>

                    <InfoTip
                      contentProps={{ maxW: "320px", px: 3, py: 2 }}
                      appIconProps={{ size: "sm", color: "fg.muted" }}
                    >
                      {"Prioritas tindak lanjut HR dalam 30 hari ke depan."}
                    </InfoTip>
                  </HStack>

                  <NavLink to={"/hr/employees/documents"} asChild={true}>
                    <Button variant={"outline"}>{"Dokumen"}</Button>
                  </NavLink>
                </HStack>

                <VStack gap={2} w={"full"}>
                  {summary.reminders.map((rem) => (
                    <HStack
                      key={rem.id}
                      justify={"space-between"}
                      align={"center"}
                      gap={3}
                      p={3}
                      rounded={radii.component}
                      bg={"bg.subtle"}
                      flexWrap={"wrap"}
                    >
                      <VStack flex={1} minW={"200px"} gap={1}>
                        <HrEmployeeUserCell
                          employeeId={rem.employeeId}
                          name={rem.employeeName}
                          subtitle={`${rem.label} • ${rem.detail}`}
                        />
                      </VStack>

                      <Badge
                        variant={"subtle"}
                        colorPalette={"neutral"}
                        flexShrink={0}
                      >
                        {rem.dueLabel}
                      </Badge>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
            </SimpleGrid>

            {/* Row 4 — Active Payroll Progress & Department Distribution */}
            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <VStack
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                w={"full"}
                h={"full"}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <HStack align={"center"} gap={2} minW={0}>
                    <Heading size={"sm"}>
                      {`Payroll Aktif • ${summary.activePayrollPeriod}`}
                    </Heading>

                    <InfoTip
                      contentProps={{ maxW: "320px", px: 3, py: 2 }}
                      appIconProps={{ size: "sm", color: "fg.muted" }}
                    >
                      {"Progres verifikasi komponen gaji sebelum finalisasi."}
                    </InfoTip>
                  </HStack>

                  <Badge variant={"subtle"} colorPalette={themeColorPalette}>
                    {summary.activePayrollStatus}
                  </Badge>
                </HStack>

                <VStack
                  gap={3}
                  p={4}
                  rounded={radii.component}
                  bg={"bg.subtle"}
                  w={"full"}
                >
                  <HStack justify={"space-between"} align={"center"}>
                    <P fontWeight={"medium"}>
                      {`${summary.payrollVerifiedCount} / ${summary.payrollTotalCount} karyawan terverifikasi`}
                    </P>

                    <P fontVariantNumeric={"tabular-nums"}>
                      {`${summary.payrollProgressPercent}%`}
                    </P>
                  </HStack>

                  <Progress.Root
                    value={summary.payrollProgressPercent}
                    colorPalette={themeColorPalette}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`${summary.payrollPendingCount} komponen lembur & potongan menunggu cek`}
                  </P>
                </VStack>

                <SimpleGrid columns={{ base: 1, sm: 3 }} gap={2} w={"full"}>
                  <VStack
                    gap={1}
                    p={3}
                    rounded={radii.component}
                    bg={"bg.subtle"}
                  >
                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Estimasi Net"}
                    </P>

                    <P fontVariantNumeric={"tabular-nums"}>
                      {summary.payrollEstimateNetLabel}
                    </P>
                  </VStack>

                  <VStack
                    gap={1}
                    p={3}
                    rounded={radii.component}
                    bg={"bg.subtle"}
                  >
                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Tanggal Payday"}
                    </P>

                    <P fontVariantNumeric={"tabular-nums"}>
                      {summary.payrollPaydayLabel}
                    </P>
                  </VStack>

                  <VStack
                    gap={1}
                    p={3}
                    rounded={radii.component}
                    bg={"bg.subtle"}
                  >
                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Belum Final"}
                    </P>

                    <P fontVariantNumeric={"tabular-nums"}>
                      {`${summary.payrollPendingCount} orang`}
                    </P>
                  </VStack>
                </SimpleGrid>

                <VStack gap={2} w={"full"}>
                  {summary.payrollSteps.map((step) => (
                    <HStack
                      key={step.id}
                      justify={"space-between"}
                      align={"center"}
                      gap={3}
                      py={1}
                    >
                      <HStack align={"center"} gap={2} minW={0}>
                        <AppIcon
                          icon={
                            step.status === "done"
                              ? CheckCircleIcon
                              : step.status === "in_progress"
                                ? ClockIcon
                                : CircleIcon
                          }
                          size={"sm"}
                          weight={step.status === "done" ? "fill" : "regular"}
                          color={
                            step.status === "done"
                              ? `${themeColorPalette}.fg`
                              : step.status === "in_progress"
                                ? "fg.muted"
                                : "fg.subtle"
                          }
                        />

                        <P
                          fontSize={"sm"}
                          color={
                            step.status === "pending" ? "fg.subtle" : undefined
                          }
                          lineClamp={1}
                        >
                          {step.label}
                        </P>
                      </HStack>

                      <P
                        fontSize={"sm"}
                        color={"fg.subtle"}
                        fontVariantNumeric={"tabular-nums"}
                        flexShrink={0}
                      >
                        {step.progressLabel}
                      </P>
                    </HStack>
                  ))}
                </VStack>

                <HStack
                  justify={"space-between"}
                  align={"center"}
                  gap={2}
                  mt={"auto"}
                  pt={1}
                  w={"full"}
                >
                  <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                    {summary.payrollCutoffLabel}
                  </P>

                  <NavLink to={"/hr/payroll/runs"} asChild={true}>
                    <Button primary={true} flexShrink={0}>
                      {"Buka Payroll"}

                      <AppIcon icon={ArrowRightIcon} />
                    </Button>
                  </NavLink>
                </HStack>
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
                    {"Distribusi Karyawan per Divisi"}
                  </Heading>

                  <InfoTip
                    contentProps={{ maxW: "320px", px: 3, py: 2 }}
                    appIconProps={{ size: "sm", color: "fg.muted" }}
                  >
                    {"Jumlah personel aktif pada masing-masing unit."}
                  </InfoTip>
                </HStack>

                <BarList
                  data={summary.departmentDistribution}
                  colorPalette={themeColorPalette}
                />
              </VStack>
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
