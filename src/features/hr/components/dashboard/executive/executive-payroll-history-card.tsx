// src/features/hr/components/dashboard/executive/executive-payroll-history-card.tsx

import { BarChart } from "@/design-system/components/chart/bar-chart/bar-chart";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { ExecutivePayrollHistoryCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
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
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.executive.payroll_history.title"]()}
        infoTip={t["hr.dashboard.executive.payroll_history.info"]()}
      />

      <VStack p={4} pt={0} w={"full"}>
        <BarChart
          data={data}
          series={payrollSeries}
          xAxisKey={"month"}
          height={"260px"}
          showLegend={true}
        />
      </VStack>
    </VStack>
  );
}
