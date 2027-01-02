// src/features/hr/pages/hr.dashboard.page.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { OverviewApprovalQueueCard } from "@/features/hr/components/dashboard/overview/overview-approval-queue-card";
import { OverviewAttendanceTrendCard } from "@/features/hr/components/dashboard/overview/overview-attendance-trend-card";
import { OverviewDepartmentDistributionCard } from "@/features/hr/components/dashboard/overview/overview-department-distribution-card";
import { OverviewEmploymentCompositionCard } from "@/features/hr/components/dashboard/overview/overview-employment-composition-card";
import { OverviewPayrollProgressCard } from "@/features/hr/components/dashboard/overview/overview-payroll-progress-card";
import { OverviewRemindersCard } from "@/features/hr/components/dashboard/overview/overview-reminders-card";
import { OverviewStatsSection } from "@/features/hr/components/dashboard/overview/overview-stats-section";
import { useHrDashboardSummaryQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { useState } from "react";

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

  // Handlers
  const handleResolveApproval = (id: string) => {
    setResolvedIds((prev) => [...prev, id]);
  };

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
            <OverviewStatsSection
              summary={summary}
              attendanceRate={attendanceRate}
              pendingCount={pendingCount}
              processedCount={processedCount}
              totalApprovalsToday={totalApprovalsToday}
              approvalProgress={approvalProgress}
            />

            <SimpleGrid columns={{ base: 1, xl: 3 }} gap={2} w={"full"}>
              <OverviewAttendanceTrendCard data={summary.attendanceTrend} />

              <OverviewEmploymentCompositionCard
                data={summary.employmentComposition}
                activeEmployees={summary.activeEmployees}
              />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <OverviewApprovalQueueCard
                items={visibleApprovals}
                onResolve={handleResolveApproval}
              />

              <OverviewRemindersCard items={summary.reminders} />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <OverviewPayrollProgressCard summary={summary} />

              <OverviewDepartmentDistributionCard
                data={summary.departmentDistribution}
              />
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
