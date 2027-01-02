// src/features/hr/pages/hr.dashboard.executive.page.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { ExecutiveBranchHealthCard } from "@/features/hr/components/dashboard/executive/executive-branch-health-card";
import { ExecutiveBranchPayrollCard } from "@/features/hr/components/dashboard/executive/executive-branch-payroll-card";
import { ExecutiveCostBreakdownCard } from "@/features/hr/components/dashboard/executive/executive-cost-breakdown-card";
import { ExecutiveHeadcountTurnoverCard } from "@/features/hr/components/dashboard/executive/executive-headcount-turnover-card";
import { ExecutiveInsightsCard } from "@/features/hr/components/dashboard/executive/executive-insights-card";
import { ExecutivePayrollHistoryCard } from "@/features/hr/components/dashboard/executive/executive-payroll-history-card";
import { ExecutiveStatsSection } from "@/features/hr/components/dashboard/executive/executive-stats-section";
import { useHrExecutiveDashboardQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";

export function HrDashboardExecutivePage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { data, isLoading } = useHrExecutiveDashboardQuery();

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
            <ExecutiveStatsSection data={data} />

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <ExecutivePayrollHistoryCard data={data.payrollSixMonths} />

              <ExecutiveHeadcountTurnoverCard data={data.headcountVsTurnover} />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <ExecutiveCostBreakdownCard
                data={data.costBreakdown}
                periodLabel={data.periodLabel}
              />

              <ExecutiveBranchPayrollCard data={data.branchPayrollCost} />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <ExecutiveBranchHealthCard
                data={data.branchAttendanceVsOvertime}
              />

              <ExecutiveInsightsCard items={data.insights} />
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
