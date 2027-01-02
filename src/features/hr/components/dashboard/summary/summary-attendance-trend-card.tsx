// src/features/hr/components/dashboard/summary/summary-attendance-trend-card.tsx

import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { SummaryAttendanceTrendCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function SummaryAttendanceTrendCard(
  props: SummaryAttendanceTrendCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [attPrimary, attSecondary, attTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["orange", "teal"],
  );
  const attendanceSeries = [
    { name: "hadir", color: attPrimary, label: "Hadir" },
    { name: "terlambat", color: attSecondary, label: "Terlambat" },
    { name: "izin", color: attTertiary, label: "Izin / Cuti" },
  ];

  return (
    <VStack
      gridColumn={{ base: "auto", xl: "span 2" }}
      rounded={radii.container}
      bg={"bg.body"}
      w={"full"}
    >
      <DashboardCardHeader
        title={t["hr.dashboard.summary.attendance_trend.title"]()}
        infoTip={t["hr.dashboard.summary.attendance_trend.info"]()}
        actionLabel={t["hr.dashboard.summary.attendance_trend.action"]()}
        actionTo={"/hr/attendance/logs"}
      />

      <VStack p={4} pt={0} w={"full"}>
        <AreaChart
          data={data}
          series={attendanceSeries}
          xAxisKey={"day"}
          height={"260px"}
          showLegend={true}
        />
      </VStack>
    </VStack>
  );
}
