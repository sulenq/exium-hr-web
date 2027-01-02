// src/features/hr/components/employee-submenus/leave/leave-overview.tsx

import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewHero,
  EmployeeDetailSubmenuOverviewRow,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { LeaveOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const LeaveOverview = (props: LeaveOverviewProps) => {
  // Props
  const { data } = props;

  // Derived Values
  const available = data.totalQuota + data.carriedOver;
  const remaining = available - data.usedDays;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader
          label={`Saldo Cuti ${data.year}`}
        />

        <EmployeeDetailSubmenuOverviewHero
          value={String(remaining)}
          unit={"hari tersisa"}
          helper={`Dari total ${available} hari tersedia`}
        />
      </VStack>

      <Separator />

      <VStack gap={3} w={"full"}>
        <EmployeeDetailSubmenuOverviewRow
          label={"Terpakai"}
          value={`${data.usedDays} hr`}
        >
          <SegmentedProgress.Root
            value={data.usedDays}
            max={available}
            size={"xs"}
          >
            <SegmentedProgress.Range />

            <SegmentedProgress.Track bg={"bg.emphasized"} />
          </SegmentedProgress.Root>
        </EmployeeDetailSubmenuOverviewRow>

        <EmployeeDetailSubmenuOverviewRow
          label={"Kuota tahunan"}
          value={`${data.totalQuota} hr`}
        />

        <EmployeeDetailSubmenuOverviewRow
          label={"Carry over"}
          value={`${data.carriedOver} hr`}
        />
      </VStack>
    </EmployeeDetailSubmenuOverviewCard>
  );
};
