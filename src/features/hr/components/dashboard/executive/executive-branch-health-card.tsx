// src/features/hr/components/dashboard/executive/executive-branch-health-card.tsx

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
import type { ExecutiveBranchHealthCardProps } from "@/features/hr/types/hr-dashboard.type";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function ExecutiveBranchHealthCard(
  props: ExecutiveBranchHealthCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [bhPrimary, bhSecondary] = pickChartSeriesColors(themeColorPalette, 2, [
    "orange",
  ]);
  const branchHealthSeries = [
    { name: "kehadiran", color: bhPrimary, label: "Kehadiran (%)" },
    { name: "lembur", color: bhSecondary, label: "Lembur (jam)" },
  ];

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Kehadiran vs Lembur per Cabang"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Mendeteksi unit dengan jam lembur tinggi vs kehadiran."}
        </InfoTip>
      </HStack>

      <BarChart
        data={data}
        series={branchHealthSeries}
        xAxisKey={"branch"}
        height={"260px"}
        showLegend={true}
      />
    </VStack>
  );
}
