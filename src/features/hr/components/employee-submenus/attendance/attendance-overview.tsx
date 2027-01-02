// src/features/hr/components/employee-submenus/attendance/attendance-overview.tsx

import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  SubmenuOverviewCard,
  SubmenuOverviewHeader,
  SubmenuOverviewHero,
  SubmenuOverviewMetrics,
  SubmenuOverviewRow,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type { AttendanceOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const AttendanceOverview = (props: AttendanceOverviewProps) => {
  // Props
  const { data } = props;

  // Derived Values
  const rate =
    data.workDays > 0
      ? Math.round((data.presentDays / data.workDays) * 100)
      : 0;

  return (
    <SubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <SubmenuOverviewHeader label={"Kehadiran Bulan Ini"} />

        <SubmenuOverviewHero
          value={`${rate}%`}
          unit={"hadir"}
          helper={`${data.presentDays} dari ${data.workDays} hari kerja`}
        />
      </VStack>

      <Separator />

      <SubmenuOverviewRow
        label={"Hari hadir"}
        value={`${data.presentDays} / ${data.workDays}`}
      >
        <SegmentedProgress.Root
          value={data.presentDays}
          max={data.workDays}
          size={"xs"}
        >
          <SegmentedProgress.Range />

          <SegmentedProgress.Track bg={"bg.emphasized"} />
        </SegmentedProgress.Root>
      </SubmenuOverviewRow>

      <Separator />

      <SubmenuOverviewMetrics
        items={[
          { label: "Hadir", value: String(data.presentDays) },
          { label: "Alpha", value: String(data.absentCount) },
          { label: "Terlambat", value: String(data.lateCount) },
        ]}
      />
    </SubmenuOverviewCard>
  );
};
