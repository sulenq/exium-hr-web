// src/features/hr/pages/hr.dashboard.page.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HR_OVERVIEW_ITEMS } from "@/features/hr/constants/hr-overview.constant";
import { useHrDashboardSummaryQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";

export function HrDashboardPage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { data: summary } = useHrDashboardSummaryQuery();

  return (
    <AppContentContainer>
      <PageTitle
        title={"HR Admin Dashboard"}
        description={
          "Pusat operasional karyawan, kehadiran, payroll, dan master data."
        }
      />

      <VStack flex={1} gap={4}>
        {summary && (
          <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
            <StatCard.Root>
              <StatCard.Header>
                <StatCard.Label>{"Karyawan Aktif"}</StatCard.Label>
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value>
                  {String(summary.activeEmployees)}
                </StatCard.Value>

                <StatCard.Helper>
                  {`Hadir hari ini: ${summary.presentToday} • Telat: ${summary.lateToday}`}
                </StatCard.Helper>
              </StatCard.Body>
            </StatCard.Root>

            <StatCard.Root>
              <StatCard.Header>
                <StatCard.Label>{"Menunggu Persetujuan"}</StatCard.Label>
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value>
                  {String(summary.pendingApprovals)}
                </StatCard.Value>

                <StatCard.Helper>
                  {`Kontrak segera berakhir: ${summary.expiringContracts}`}
                </StatCard.Helper>
              </StatCard.Body>
            </StatCard.Root>

            <StatCard.Root>
              <StatCard.Header>
                <StatCard.Label>{"Patroli Hari Ini"}</StatCard.Label>
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value>
                  {`${summary.patrolCompletedToday} / ${summary.patrolTotalToday}`}
                </StatCard.Value>

                <StatCard.Helper>
                  {`Payroll ${summary.activePayrollPeriod}: ${summary.activePayrollStatus}`}
                </StatCard.Helper>
              </StatCard.Body>
            </StatCard.Root>
          </SimpleGrid>
        )}

        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {HR_OVERVIEW_ITEMS.map((item) => (
            <VStack
              key={item.title}
              gap={2}
              p={5}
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
      </VStack>
    </AppContentContainer>
  );
}
