// src/features/hr/components/employee-submenus/licenses/licenses-overview.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  SubmenuOverviewCard,
  SubmenuOverviewHeader,
  SubmenuOverviewHero,
  SubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type { LicensesOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const LicensesOverview = (props: LicensesOverviewProps) => {
  // Props
  const { items } = props;

  // Derived Values
  const activeCount = items.filter((item) => item.status === "active").length;
  const alertCount = items.filter(
    (item) => item.status === "expiring_soon" || item.status === "expired",
  ).length;

  return (
    <SubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <SubmenuOverviewHeader label={"Sertifikasi & Lisensi"} />

        <SubmenuOverviewHero
          value={String(activeCount)}
          unit={`/ ${items.length} aktif`}
          helper={"Pantau masa berlaku STR, SIP, dan sertifikat profesi"}
        />
      </VStack>

      <Separator />

      <SubmenuOverviewMetrics
        items={[
          {
            label: "Aktif",
            value: String(activeCount),
            colorPalette: activeCount > 0 ? "green" : undefined,
          },
          {
            label: "Perlu Pembaruan",
            value: String(alertCount),
            colorPalette: alertCount > 0 ? "orange" : undefined,
          },
        ]}
      />
    </SubmenuOverviewCard>
  );
};
