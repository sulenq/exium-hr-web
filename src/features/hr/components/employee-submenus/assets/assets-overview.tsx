// src/features/hr/components/employee-submenus/assets/assets-overview.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  SubmenuOverviewCard,
  SubmenuOverviewHeader,
  SubmenuOverviewHero,
  SubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type { AssetsOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const AssetsOverview = (props: AssetsOverviewProps) => {
  // Props
  const { items } = props;

  // Derived Values
  const assignedCount = items.filter(
    (asset) => asset.status === "assigned",
  ).length;
  const serviceCount = items.filter(
    (asset) => asset.condition !== "Baik",
  ).length;

  return (
    <SubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <SubmenuOverviewHeader label={"Inventaris Karyawan"} />

        <SubmenuOverviewHero
          value={String(assignedCount)}
          unit={"unit dipegang"}
          helper={`Dari total ${items.length} riwayat serah terima aset`}
        />
      </VStack>

      <Separator />

      <SubmenuOverviewMetrics
        items={[
          { label: "Dipegang", value: String(assignedCount) },
          {
            label: "Perlu Servis",
            value: String(serviceCount),
            colorPalette: serviceCount > 0 ? "orange" : undefined,
          },
        ]}
      />
    </SubmenuOverviewCard>
  );
};
