// src/features/hr/components/dashboard/executive/executive-cost-breakdown-card.tsx

import { DonutChart } from "@/design-system/components/chart/donut-chart/donut-chart";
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
import type { ExecutiveCostBreakdownCardProps } from "@/features/hr/types/hr-dashboard.type";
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
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Komposisi Biaya Tenaga Kerja"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {`Distribusi beban periode ${periodLabel} (Jt Rp)`}
        </InfoTip>
      </HStack>

      <DonutChart data={costBreakdownData} height={"260px"} showLegend={true} />
    </VStack>
  );
}
