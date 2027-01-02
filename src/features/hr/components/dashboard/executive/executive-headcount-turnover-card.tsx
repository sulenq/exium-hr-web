// src/features/hr/components/dashboard/executive/executive-headcount-turnover-card.tsx

import { LineChart } from "@/design-system/components/chart/line-chart/line-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { ExecutiveHeadcountTurnoverCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function ExecutiveHeadcountTurnoverCard(
  props: ExecutiveHeadcountTurnoverCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [hcPrimary, hcSecondary, hcTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["green", "red"],
  );
  const headcountSeries = [
    { name: "aktif", color: hcPrimary, label: "Total Aktif" },
    { name: "masuk", color: hcSecondary, label: "Masuk" },
    { name: "keluar", color: hcTertiary, label: "Keluar" },
  ];

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.executive.headcount_turnover.title"]()}
        infoTip={t["hr.dashboard.executive.headcount_turnover.info"]()}
      />

      <VStack p={4} pt={0} w={"full"}>
        <LineChart
          data={data}
          series={headcountSeries}
          xAxisKey={"month"}
          height={"260px"}
          showLegend={true}
        />
      </VStack>
    </VStack>
  );
}
