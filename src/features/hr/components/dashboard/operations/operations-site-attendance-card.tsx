// src/features/hr/components/dashboard/operations/operations-site-attendance-card.tsx

import { BarChart } from "@/design-system/components/chart/bar-chart/bar-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { OperationsSiteAttendanceCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function OperationsSiteAttendanceCard(
  props: OperationsSiteAttendanceCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [sitePrimary, siteSecondary, siteTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["orange", "red"],
  );
  const siteAttendanceSeries = [
    { name: "hadir", color: sitePrimary, label: "Hadir", stackId: "slot" },
    {
      name: "telat",
      color: siteSecondary,
      label: "Terlambat",
      stackId: "slot",
    },
    { name: "kosong", color: siteTertiary, label: "Kosong", stackId: "slot" },
  ];

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.operations.site_attendance.title"]()}
        infoTip={t["hr.dashboard.operations.site_attendance.info"]()}
      />

      <VStack p={4} pt={0} w={"full"}>
        <BarChart
          data={data}
          series={siteAttendanceSeries}
          xAxisKey={"site"}
          height={"260px"}
          showLegend={true}
        />
      </VStack>
    </VStack>
  );
}
