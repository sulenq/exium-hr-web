// src/features/hr/components/dashboard/executive/executive-branch-payroll-card.tsx

import { BarList } from "@/design-system/components/chart/bar-list/bar-list";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { ExecutiveBranchPayrollCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";

export function ExecutiveBranchPayrollCard(
  props: ExecutiveBranchPayrollCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.executive.branch_payroll.title"]()}
        infoTip={t["hr.dashboard.executive.branch_payroll.info"]()}
      />

      <VStack p={4} pt={0} w={"full"}>
        <BarList data={data} colorPalette={themeColorPalette} />
      </VStack>
    </VStack>
  );
}
