// src/features/hr/pages/hr.dashboard.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
import { BarList } from "@/design-system/components/chart/bar-list/bar-list";
import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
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
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { HR_OVERVIEW_ITEMS } from "@/features/hr/constants/hr-overview.constant";
import { useHrDashboardSummaryQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import { isEmptyArray } from "@/shared/utils/data/array";
import { ArrowRightIcon, SealCheckIcon } from "@phosphor-icons/react";
import { useState } from "react";

const ATTENDANCE_SERIES = [
  { name: "hadir", color: "green.solid", label: "Hadir" },
  { name: "terlambat", color: "orange.solid", label: "Terlambat" },
  { name: "izin", color: "blue.solid", label: "Izin / Cuti" },
];

export function HrDashboardPage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { data: summary, isLoading } = useHrDashboardSummaryQuery();

  // States
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);

  // Derived Values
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

  return (
    <AppContentContainer>
      <PageTitle
        title={"Operasional HR"}
        description={
          "Pusat pantauan kehadiran harian, antrean persetujuan, kontrak, dan payroll aktif."
        }
        actions={
          <HStack gap={2} flexWrap={"wrap"}>
            <NavLink to={"/hr/dashboard/executive"} asChild={true}>
              <Button variant={"outline"}>{"Owner & Eksekutif"}</Button>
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
                  <StatCard.Label color={"whiteAlpha.900"}>
                    {"Karyawan Aktif"}
                  </StatCard.Label>

                  <Badge
                    variant={"subtle"}
                    bg={"whiteAlpha.200"}
                    color={"white"}
                  >
                    {"+3 MoM"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value color={"white"}>
                    {String(summary.activeEmployees)}
                  </StatCard.Value>

                  <StatCard.Helper color={"whiteAlpha.800"}>
                    {`Hadir ${summary.presentToday} • Telat ${summary.lateToday} • Alpha ${summary.absentToday}`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Sparkline
                    data={summary.headcountTrend}
                    dataKey={"value"}
                    color={"white"}
                    width={"full"}
                    height={"36px"}
                  />
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root
                variant={"tinted"}
                colorPalette={attendanceRate >= 95 ? "green" : "orange"}
              >
                <StatCard.Header>
                  <StatCard.Label>{"Tingkat Kehadiran"}</StatCard.Label>

                  <Badge
                    variant={"subtle"}
                    colorPalette={attendanceRate >= 95 ? "green" : "orange"}
                  >
                    {"Target 95%"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value
                    colorPalette={attendanceRate >= 95 ? "green" : "orange"}
                  >
                    {`${attendanceRate}%`}
                  </StatCard.Value>

                  <StatCard.Helper>
                    {`${summary.presentToday} dari ${summary.activeEmployees} karyawan hadir`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(100, attendanceRate)}
                    colorPalette={attendanceRate >= 95 ? "green" : "orange"}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root
                variant={"tinted"}
                colorPalette={pendingCount > 0 ? "orange" : "green"}
              >
                <StatCard.Header>
                  <StatCard.Label>{"Menunggu Persetujuan"}</StatCard.Label>

                  <Badge
                    variant={"subtle"}
                    colorPalette={pendingCount > 0 ? "orange" : "green"}
                  >
                    {pendingCount > 0 ? "Perlu Review" : "Tuntas"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value
                    colorPalette={pendingCount > 0 ? "orange" : "green"}
                  >
                    {String(pendingCount)}
                  </StatCard.Value>

                  <StatCard.Helper>
                    {"SLA respon target <24 jam kerja"}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={
                      summary.pendingApprovals > 0
                        ? Math.round(
                            ((summary.pendingApprovals - pendingCount) /
                              summary.pendingApprovals) *
                              100,
                          )
                        : 100
                    }
                    colorPalette={pendingCount > 0 ? "orange" : "green"}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </StatCard.Footer>
              </StatCard.Root>

              <StatCard.Root variant={"tinted"} colorPalette={"red"}>
                <StatCard.Header>
                  <StatCard.Label>{"Kontrak Segera Habis"}</StatCard.Label>

                  <Badge variant={"subtle"} colorPalette={"red"}>
                    {"<30 Hari"}
                  </Badge>
                </StatCard.Header>

                <StatCard.Body>
                  <StatCard.Value colorPalette={"red"}>
                    {String(summary.expiringContracts)}
                  </StatCard.Value>

                  <StatCard.Helper>
                    {`Payroll ${summary.activePayrollPeriod}: ${summary.activePayrollStatus}`}
                  </StatCard.Helper>
                </StatCard.Body>

                <StatCard.Footer>
                  <Progress.Root
                    value={Math.min(100, summary.payrollProgressPercent)}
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

            {/* Row 2 — Attendance Trend & Employment Composition */}
            <SimpleGrid columns={{ base: 1, xl: 3 }} gap={2} w={"full"}>
              <VStack
                gridColumn={{ base: "auto", xl: "span 2" }}
                gap={4}
                p={4}
                rounded={radii.container}
                bg={"bg.body"}
                bgImage={
                  attendanceRate >= 95
                    ? "radial-gradient(ellipse at 100% 0%, var(--chakra-colors-green-subtle) 0%, transparent 55%)"
                    : "radial-gradient(ellipse at 100% 0%, var(--chakra-colors-orange-subtle) 0%, transparent 55%)"
                }
                w={"full"}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <VStack gap={1}>
                    <Heading size={"sm"}>
                      {"Tren Kehadiran 7 Hari Terakhir"}
                    </Heading>

                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {
                        "Perbandingan hadir tepat waktu, terlambat, dan izin/cuti."
                      }
                    </P>
                  </VStack>

                  <NavLink to={"/hr/attendance/logs"} asChild={true}>
                    <Button variant={"outline"}>
                      {"Log Presensi"}

                      <AppIcon icon={ArrowRightIcon} />
                    </Button>
                  </NavLink>
                </HStack>

                <AreaChart
                  data={summary.attendanceTrend}
                  series={ATTENDANCE_SERIES}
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
                <VStack gap={1}>
                  <Heading size={"sm"}>{"Komposisi Status Karyawan"}</Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`Total ${summary.activeEmployees} personel aktif`}
                  </P>
                </VStack>

                <DonutChart
                  data={summary.employmentComposition}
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
                  <VStack gap={1}>
                    <Heading size={"sm"}>
                      {"Antrean Persetujuan Terbaru"}
                    </Heading>

                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Tindak lanjuti langsung tanpa berpindah halaman."}
                    </P>
                  </VStack>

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
                          <Badge
                            variant={"subtle"}
                            colorPalette={item.colorPalette}
                          >
                            {item.category}
                          </Badge>

                          <VerificationActionModal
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
                          >
                            <Button variant={"outline"} colorPalette={"green"}>
                              <AppIcon icon={SealCheckIcon} />
                              {"Verifikasi"}
                            </Button>
                          </VerificationActionModal>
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
                  <VStack gap={1}>
                    <Heading size={"sm"}>
                      {"Pengingat Kontrak & Dokumen"}
                    </Heading>

                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Prioritas tindak lanjut HR dalam 30 hari ke depan."}
                    </P>
                  </VStack>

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
                        colorPalette={rem.colorPalette}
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
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <VStack gap={1}>
                    <Heading size={"sm"}>
                      {`Payroll Aktif • ${summary.activePayrollPeriod}`}
                    </Heading>

                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {"Progres verifikasi komponen gaji sebelum finalisasi."}
                    </P>
                  </VStack>

                  <Badge variant={"subtle"} colorPalette={"blue"}>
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

                    <P
                      fontWeight={"semibold"}
                      fontVariantNumeric={"tabular-nums"}
                    >
                      {`${summary.payrollProgressPercent}%`}
                    </P>
                  </HStack>

                  <Progress.Root
                    value={summary.payrollProgressPercent}
                    colorPalette={"blue"}
                    w={"full"}
                  >
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>

                  <HStack justify={"space-between"} align={"center"} pt={1}>
                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {`${summary.payrollTotalCount - summary.payrollVerifiedCount} komponen lembur & potongan menunggu cek`}
                    </P>

                    <NavLink to={"/hr/payroll/runs"} asChild={true}>
                      <Button primary={true}>
                        {"Buka Payroll"}

                        <AppIcon icon={ArrowRightIcon} />
                      </Button>
                    </NavLink>
                  </HStack>
                </VStack>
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
                    {"Distribusi Karyawan per Divisi"}
                  </Heading>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Jumlah personel aktif pada masing-masing unit."}
                  </P>
                </VStack>

                <BarList
                  data={summary.departmentDistribution}
                  colorPalette={"blue"}
                />
              </VStack>
            </SimpleGrid>

            {/* Row 5 — Module Shortcuts */}
            <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
              {HR_OVERVIEW_ITEMS.map((item) => (
                <VStack
                  key={item.title}
                  gap={2}
                  p={4}
                  rounded={radii.container}
                  bg={"bg.body"}
                >
                  <AppIcon icon={item.icon} color={"fg.muted"} />

                  <P fontWeight={"semibold"}>{item.title}</P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {item.description}
                  </P>
                </VStack>
              ))}
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
