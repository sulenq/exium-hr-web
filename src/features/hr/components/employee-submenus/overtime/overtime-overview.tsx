// src/features/hr/components/employee-submenus/overtime/overtime-overview.tsx

import { Progress } from "@/design-system/components/feedback/progress/progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewHero,
  EmployeeDetailSubmenuOverviewRow,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { OvertimeOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const OvertimeOverview = (props: OvertimeOverviewProps) => {
  // Props
  const { data } = props;

  // Derived Values
  const capPct = Math.min(
    100,
    Math.round((data.monthlyHours / data.monthlyCapHours) * 100),
  );
  const isNearCap = capPct > 80;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader label={"Jam Lembur Bulan Ini"} />

        <EmployeeDetailSubmenuOverviewHero
          value={String(data.monthlyHours)}
          unit={"jam"}
          helper={`Dari batas ${data.monthlyCapHours} jam per bulan`}
        />
      </VStack>

      <Separator />

      <VStack gap={3} w={"full"}>
        <EmployeeDetailSubmenuOverviewRow
          label={"Pemakaian"}
          value={`${capPct}%`}
        >
          <Progress.Root
            value={capPct}
            colorPalette={isNearCap ? "orange" : "blue"}
          >
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </EmployeeDetailSubmenuOverviewRow>

        <EmployeeDetailSubmenuOverviewRow
          label={"Sisa kuota"}
          value={`${Math.max(0, data.monthlyCapHours - data.monthlyHours)} jam`}
        />
      </VStack>
    </EmployeeDetailSubmenuOverviewCard>
  );
};
