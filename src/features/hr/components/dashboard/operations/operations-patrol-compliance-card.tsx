// src/features/hr/components/dashboard/operations/operations-patrol-compliance-card.tsx

import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { OperationsPatrolComplianceCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";

export function OperationsPatrolComplianceCard(
  props: OperationsPatrolComplianceCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const patrolTrendSeries = [
    { name: "terjadwal", color: "neutral.emphasized", label: "Terjadwal" },
    { name: "selesai", color: `${themeColorPalette}.solid`, label: "Selesai" },
  ];

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.operations.patrol_compliance.title"]()}
        infoTip={t["hr.dashboard.operations.patrol_compliance.info"]()}
      />

      <VStack p={4} pt={0} w={"full"}>
        <AreaChart
          data={data}
          series={patrolTrendSeries}
          xAxisKey={"day"}
          height={"260px"}
          showLegend={true}
        />
      </VStack>
    </VStack>
  );
}
