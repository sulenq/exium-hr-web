// src/features/hr/pages/hr.dashboard.operations.page.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { OperationsPatrolComplianceCard } from "@/features/hr/components/dashboard/operations/operations-patrol-compliance-card";
import { OperationsPatrolFeedCard } from "@/features/hr/components/dashboard/operations/operations-patrol-feed-card";
import { OperationsSiteAttendanceCard } from "@/features/hr/components/dashboard/operations/operations-site-attendance-card";
import { OperationsSiteSlaCard } from "@/features/hr/components/dashboard/operations/operations-site-sla-card";
import { OperationsStatsSection } from "@/features/hr/components/dashboard/operations/operations-stats-section";
import { useHrOperationsDashboardQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";

export function HrDashboardOperationsPage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { data, isLoading } = useHrOperationsDashboardQuery();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Operasional Site & Patroli"}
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
            <OperationsStatsSection data={data} />

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <OperationsSiteAttendanceCard data={data.siteAttendanceBars} />

              <OperationsPatrolComplianceCard
                data={data.patrolComplianceTrend}
              />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap={2} w={"full"}>
              <OperationsSiteSlaCard items={data.siteStatuses} />

              <OperationsPatrolFeedCard items={data.patrolFeed} />
            </SimpleGrid>
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
