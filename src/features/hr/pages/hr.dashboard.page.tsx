// src/features/hr/pages/hr.dashboard.page.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HR_OVERVIEW_ITEMS } from "@/features/hr/constants/hr-overview.constant";
import { useHrDashboardSummaryQuery } from "@/features/hr/hooks/use-hr-dashboard.query";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";

const HEADCOUNT_TREND = [
  { value: 118 },
  { value: 120 },
  { value: 122 },
  { value: 123 },
  { value: 125 },
  { value: 128 },
];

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

                <Badge variant={"subtle"} colorPalette={"green"}>
                  {"+3 MoM"}
                </Badge>
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value primary={true}>
                  {String(summary.activeEmployees)}
                </StatCard.Value>

                <StatCard.Helper>
                  {`Hadir hari ini: ${summary.presentToday} • Telat: ${summary.lateToday}`}
                </StatCard.Helper>
              </StatCard.Body>

              <StatCard.Footer>
                <Sparkline
                  data={HEADCOUNT_TREND}
                  dataKey={"value"}
                  width={"full"}
                  height={"36px"}
                />
              </StatCard.Footer>
            </StatCard.Root>

            <StatCard.Root>
              <StatCard.Header>
                <StatCard.Label>{"Menunggu Persetujuan"}</StatCard.Label>

                {summary.pendingApprovals > 0 && (
                  <Badge variant={"subtle"} colorPalette={"orange"}>
                    {"Perlu Review"}
                  </Badge>
                )}
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value
                  colorPalette={
                    summary.pendingApprovals > 0 ? "orange" : "green"
                  }
                >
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

                <Badge variant={"subtle"} colorPalette={"blue"}>
                  {`${
                    summary.patrolTotalToday > 0
                      ? Math.round(
                          (summary.patrolCompletedToday /
                            summary.patrolTotalToday) *
                            100,
                        )
                      : 0
                  }%`}
                </Badge>
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value>
                  {`${summary.patrolCompletedToday} / ${summary.patrolTotalToday}`}
                </StatCard.Value>

                <StatCard.Helper>
                  {`Payroll ${summary.activePayrollPeriod}: ${summary.activePayrollStatus}`}
                </StatCard.Helper>
              </StatCard.Body>

              <StatCard.Footer>
                <Progress.Root
                  value={
                    summary.patrolTotalToday > 0
                      ? Math.round(
                          (summary.patrolCompletedToday /
                            summary.patrolTotalToday) *
                            100,
                        )
                      : 0
                  }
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
