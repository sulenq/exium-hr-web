// src/features/hr/components/dashboard/executive/executive-headcount-turnover-card.tsx

import { LineChart } from "@/design-system/components/chart/line-chart/line-chart";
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
import type { ExecutiveHeadcountTurnoverCardProps } from "@/features/hr/types/hr-dashboard.type";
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
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Pertumbuhan Headcount vs Turnover"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Dinamika rekrutmen baru terhadap karyawan keluar."}
        </InfoTip>
      </HStack>

      <LineChart
        data={data}
        series={headcountSeries}
        xAxisKey={"month"}
        height={"260px"}
        showLegend={true}
      />
    </VStack>
  );
}
