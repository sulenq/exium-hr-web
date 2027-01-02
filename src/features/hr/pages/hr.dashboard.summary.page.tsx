// src/features/hr/pages/hr.dashboard.summary.page.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { SummaryApprovalQueueCard } from "@/features/hr/components/dashboard/summary/summary-approval-queue-card";
import { SummaryAttendanceTrendCard } from "@/features/hr/components/dashboard/summary/summary-attendance-trend-card";
import { SummaryDepartmentDistributionCard } from "@/features/hr/components/dashboard/summary/summary-department-distribution-card";
import { SummaryEmploymentCompositionCard } from "@/features/hr/components/dashboard/summary/summary-employment-composition-card";
import { SummaryPayrollProgressCard } from "@/features/hr/components/dashboard/summary/summary-payroll-progress-card";
import { SummaryRemindersCard } from "@/features/hr/components/dashboard/summary/summary-reminders-card";
import { SummaryStatsSection } from "@/features/hr/components/dashboard/summary/summary-stats-section";
import { useHrDashboardSummaryQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { useState } from "react";

export function HrDashboardSummaryPage() {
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
        title={"Ringkasan HR"}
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
            <SummaryStatsSection
              summary={summary}
              attendanceRate={attendanceRate}
              pendingCount={pendingCount}
              processedCount={processedCount}
              totalApprovalsToday={totalApprovalsToday}
              approvalProgress={approvalProgress}
            />

            <SimpleGrid columns={{ base: 1, xl: 3 }} gap={2} w={"full"}>
              <SummaryAttendanceTrendCard data={summary.attendanceTrend} />

              <SummaryEmploymentCompositionCard
                data={summary.employmentComposition}
                activeEmployees={summary.activeEmployees}
              />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <SummaryApprovalQueueCard
                items={visibleApprovals}
                onResolve={handleResolveApproval}
              />

              <SummaryRemindersCard items={summary.reminders} />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <SummaryPayrollProgressCard summary={summary} />

              <SummaryDepartmentDistributionCard
                data={summary.departmentDistribution}
              />
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
