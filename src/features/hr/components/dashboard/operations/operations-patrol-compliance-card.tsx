// src/features/hr/components/dashboard/operations/operations-patrol-compliance-card.tsx

import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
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
import type { OperationsPatrolComplianceCardProps } from "@/features/hr/types/hr-dashboard.type";

export function OperationsPatrolComplianceCard(
  props: OperationsPatrolComplianceCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const patrolTrendSeries = [
    { name: "terjadwal", color: "neutral.emphasized", label: "Terjadwal" },
    { name: "selesai", color: `${themeColorPalette}.solid`, label: "Selesai" },
  ];

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Tren Kepatuhan Patroli 7 Hari"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Checkpoint selesai dibanding target terjadwal."}
        </InfoTip>
      </HStack>

      <AreaChart
        data={data}
        series={patrolTrendSeries}
        xAxisKey={"day"}
        height={"260px"}
        showLegend={true}
      />
    </VStack>
  );
}
