// src/features/hr/components/employee-submenus/reimbursements/reimbursements-overview.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewHero,
  EmployeeDetailSubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { ReimbursementsOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const ReimbursementsOverview = (props: ReimbursementsOverviewProps) => {
  // Props
  const { items } = props;

  // Derived Values
  const pendingCount = items.filter((item) => item.status === "pending").length;
  const approvedCount = items.filter(
    (item) => item.status === "approved",
  ).length;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader label={"Klaim & SPPD"} />

        <EmployeeDetailSubmenuOverviewHero
          value={String(items.length)}
          unit={"pengajuan tercatat"}
          helper={"Seluruh klaim medis, operasional, dan perjalanan dinas"}
        />
      </VStack>

      <Separator />

      <EmployeeDetailSubmenuOverviewMetrics
        items={[
          {
            label: "Menunggu",
            value: String(pendingCount),
            colorPalette: pendingCount > 0 ? "orange" : undefined,
          },
          {
            label: "Dicairkan",
            value: String(approvedCount),
            colorPalette: approvedCount > 0 ? "green" : undefined,
          },
        ]}
      />
    </EmployeeDetailSubmenuOverviewCard>
  );
};
