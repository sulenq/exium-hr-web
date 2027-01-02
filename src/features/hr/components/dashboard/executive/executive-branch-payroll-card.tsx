// src/features/hr/components/dashboard/executive/executive-branch-payroll-card.tsx

import { BarList } from "@/design-system/components/chart/bar-list/bar-list";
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
import type { ExecutiveBranchPayrollCardProps } from "@/features/hr/types/hr-dashboard.type";

export function ExecutiveBranchPayrollCard(
  props: ExecutiveBranchPayrollCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Biaya Payroll per Cabang (Jt Rp)"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Peringkat beban kompensasi tertinggi antar lokasi."}
        </InfoTip>
      </HStack>

      <BarList data={data} colorPalette={themeColorPalette} />
    </VStack>
  );
}
