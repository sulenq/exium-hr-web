// src/features/hr/components/dashboard/executive/executive-cost-breakdown-card.tsx

import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { ExecutiveCostBreakdownCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function ExecutiveCostBreakdownCard(
  props: ExecutiveCostBreakdownCardProps,
) {
  // Props
  const { data, periodLabel } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const costPalette = pickChartSeriesColors(themeColorPalette, 4, [
    "teal",
    "orange",
    "purple",
  ]);
  const costBreakdownData = data.map((seg, idx) => ({
    ...seg,
    color: costPalette[idx % costPalette.length],
  }));

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.executive.cost_breakdown.title"]()}
        infoTip={t["hr.dashboard.executive.cost_breakdown.info"]({
          period: periodLabel,
        })}
      />

      <VStack p={4} pt={0} w={"full"}>
        <DonutChart
          data={costBreakdownData}
          height={"260px"}
          showLegend={true}
        />
      </VStack>
    </VStack>
  );
}
