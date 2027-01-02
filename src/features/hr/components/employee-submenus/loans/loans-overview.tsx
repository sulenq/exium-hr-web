// src/features/hr/components/employee-submenus/loans/loans-overview.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  SubmenuOverviewCard,
  SubmenuOverviewHeader,
  SubmenuOverviewHero,
  SubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type { LoansOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const LoansOverview = (props: LoansOverviewProps) => {
  // Props
  const { items } = props;

  // Derived Values
  const activeCount = items.filter((loan) => loan.status === "active").length;
  const paidCount = items.filter((loan) => loan.status === "paid").length;

  return (
    <SubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <SubmenuOverviewHeader label={"Kas Bon & Pinjaman"} />

        <SubmenuOverviewHero
          value={String(activeCount)}
          unit={"pinjaman berjalan"}
          helper={`Total ${items.length} riwayat kas bon tercatat`}
        />
      </VStack>

      <Separator />

      <SubmenuOverviewMetrics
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
    </SubmenuOverviewCard>
  );
};
