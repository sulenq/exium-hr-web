// src/features/hr/components/employee-submenus/employment/employment-overview.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  SubmenuOverviewCard,
  SubmenuOverviewHeader,
  SubmenuOverviewHero,
  SubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type { EmploymentOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const EmploymentOverview = (props: EmploymentOverviewProps) => {
  // Props
  const { data } = props;

  return (
    <SubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <SubmenuOverviewHeader
          label={"Status Kepegawaian"}
          right={<StatusLabel colorPalette={"green"}>{"Aktif"}</StatusLabel>}
        />

        <SubmenuOverviewHero
          value={data.statusCode}
          helper={data.statusLabel}
        />
      </VStack>

      <Separator />

      <SubmenuOverviewMetrics
        items={[
          { label: "Masa Kerja", value: data.tenureLabel },
          {
            label: "Berakhir Kontrak",
            value: data.contractEndDate ?? "Permanen",
          },
        ]}
      />
    </SubmenuOverviewCard>
  );
};
