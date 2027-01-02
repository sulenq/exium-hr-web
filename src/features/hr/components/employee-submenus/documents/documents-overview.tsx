// src/features/hr/components/employee-submenus/documents/documents-overview.tsx

import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewHero,
  EmployeeDetailSubmenuOverviewRow,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { DocumentsOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const DocumentsOverview = (props: DocumentsOverviewProps) => {
  // Props
  const { data } = props;

  // Derived Values
  const pct = Math.round((data.mandatoryCompleted / data.mandatoryTotal) * 100);
  const pendingCount = data.items.filter(
    (item) => item.status === "pending_verification",
  ).length;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader label={"Dokumen Wajib"} />

        <EmployeeDetailSubmenuOverviewHero
          value={String(data.mandatoryCompleted)}
          unit={`/ ${data.mandatoryTotal} lengkap`}
          helper={
            pendingCount > 0
              ? `${pendingCount} dokumen menunggu verifikasi`
              : "Seluruh berkas yang diunggah sudah ditinjau"
          }
        />
      </VStack>

      <Separator />

      <EmployeeDetailSubmenuOverviewRow label={"Kelengkapan"} value={`${pct}%`}>
        <SegmentedProgress.Root
          value={data.mandatoryCompleted}
          max={data.mandatoryTotal}
          size={"xs"}
        >
          <SegmentedProgress.Range />

          <SegmentedProgress.Track bg={"bg.emphasized"} />
        </SegmentedProgress.Root>
      </EmployeeDetailSubmenuOverviewRow>
    </EmployeeDetailSubmenuOverviewCard>
  );
};
