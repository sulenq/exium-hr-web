// src/features/hr/components/employee-submenus/loans/loans-overview.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewHero,
  EmployeeDetailSubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { LoansOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const LoansOverview = (props: LoansOverviewProps) => {
  // Props
  const { items } = props;

  // Derived Values
  const activeCount = items.filter((loan) => loan.status === "active").length;
  const paidCount = items.filter((loan) => loan.status === "paid").length;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader label={"Kas Bon & Pinjaman"} />

        <EmployeeDetailSubmenuOverviewHero
          value={String(activeCount)}
          unit={"pinjaman berjalan"}
          helper={`Total ${items.length} riwayat kas bon tercatat`}
        />
      </VStack>

      <Separator />

      <EmployeeDetailSubmenuOverviewMetrics
        items={[
          {
            label: "Berjalan",
            value: String(activeCount),
            colorPalette: activeCount > 0 ? "orange" : undefined,
          },
          {
            label: "Lunas",
            value: String(paidCount),
            colorPalette: paidCount > 0 ? "green" : undefined,
          },
        ]}
      />
    </EmployeeDetailSubmenuOverviewCard>
  );
};
