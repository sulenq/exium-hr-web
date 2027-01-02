// src/features/hr/components/dashboard/overview/overview-employment-composition-card.tsx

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
import type { OverviewEmploymentCompositionCardProps } from "@/features/hr/types/hr-dashboard.type";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function OverviewEmploymentCompositionCard(
  props: OverviewEmploymentCompositionCardProps,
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
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Komposisi Status Karyawan"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {`Total ${activeEmployees} personel aktif`}
        </InfoTip>
      </HStack>

      <DonutChart data={compositionData} height={"260px"} showLegend={true} />
    </VStack>
  );
}
