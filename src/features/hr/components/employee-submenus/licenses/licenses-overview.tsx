// src/features/hr/components/employee-submenus/licenses/licenses-overview.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewHero,
  EmployeeDetailSubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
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
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader label={"Sertifikasi & Lisensi"} />

        <EmployeeDetailSubmenuOverviewHero
          value={String(activeCount)}
          unit={`/ ${items.length} aktif`}
          helper={"Pantau masa berlaku STR, SIP, dan sertifikat profesi"}
        />
      </VStack>

      <Separator />

      <EmployeeDetailSubmenuOverviewMetrics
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
    </EmployeeDetailSubmenuOverviewCard>
  );
};
