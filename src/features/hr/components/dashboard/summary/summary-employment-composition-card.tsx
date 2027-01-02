// src/features/hr/components/dashboard/summary/summary-employment-composition-card.tsx

import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { SummaryEmploymentCompositionCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function SummaryEmploymentCompositionCard(
  props: SummaryEmploymentCompositionCardProps,
) {
  // Props
  const { data, activeEmployees } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const compositionPalette = pickChartSeriesColors(themeColorPalette, 4, [
    "teal",
    "orange",
    "purple",
  ]);
  const compositionData = data.map((seg, idx) => ({
    ...seg,
    color: compositionPalette[idx % compositionPalette.length],
  }));

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.summary.employment_composition.title"]()}
        infoTip={t["hr.dashboard.summary.employment_composition.info"]({
          count: activeEmployees,
        })}
      />

      <VStack p={4} pt={0} w={"full"}>
        <DonutChart data={compositionData} height={"260px"} showLegend={true} />
      </VStack>
    </VStack>
  );
}
