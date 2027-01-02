// src/features/hr/components/dashboard/executive/executive-payroll-history-card.tsx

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
import type { ExecutivePayrollHistoryCardProps } from "@/features/hr/types/hr-dashboard.type";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";

export function ExecutivePayrollHistoryCard(
  props: ExecutivePayrollHistoryCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [payPrimary, paySecondary, payTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["teal", "purple"],
  );
  const payrollSeries = [
    { name: "pokok", color: payPrimary, label: "Gaji Pokok", stackId: "cost" },
    {
      name: "tunjangan",
      color: paySecondary,
      label: "Tunjangan & Lembur",
      stackId: "cost",
    },
    {
      name: "bpjs",
      color: payTertiary,
      label: "BPJS & Pajak",
      stackId: "cost",
    },
  ];

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>
          {"Biaya Payroll 6 Bulan Terakhir (Jt Rp)"}
        </Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Komposisi gaji pokok, tunjangan/lembur, dan BPJS/pajak."}
        </InfoTip>
      </HStack>

      <BarChart
        data={data}
        series={payrollSeries}
        xAxisKey={"month"}
        height={"260px"}
        showLegend={true}
      />
    </VStack>
  );
}
