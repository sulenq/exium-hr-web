// src/features/hr/components/dashboard/operations/operations-site-attendance-card.tsx

import { BarChart } from "@/design-system/components/chart/bar-chart/bar-chart";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Heading } from "@/design-system/components/typography/heading/heading";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import type { OperationsSiteAttendanceCardProps } from "@/features/hr/types/hr-dashboard.type";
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
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Status Kehadiran per Client Site"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Pantau pos kosong dan keterlambatan secara langsung."}
        </InfoTip>
      </HStack>

      <BarChart
        data={data}
        series={siteAttendanceSeries}
        xAxisKey={"site"}
        height={"260px"}
        showLegend={true}
      />
    </VStack>
  );
}
