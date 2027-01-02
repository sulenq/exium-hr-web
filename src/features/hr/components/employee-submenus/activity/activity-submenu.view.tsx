// src/features/hr/components/employee-submenus/activity/activity-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { ActivityTimelineItem } from "@/features/hr/components/employee-submenus/activity/activity-timeline-item";
import {
  ACTIVITY_COLUMNS,
  ACTIVITY_FILTERS,
} from "@/features/hr/components/employee-submenus/activity/activity.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type {
  ActivitySubmenuViewProps,
  EmployeeActivityItem,
} from "@/features/hr/types/employee-submenus.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { useState } from "react";

export const ActivitySubmenuView = (props: ActivitySubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // States
  const [category, setCategory] = useState<
    "all" | EmployeeActivityItem["category"]
  >("all");

  // Derived Values
  const filtered =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <SubmenuHistoryModal
          modalKey={`emp-activity-history-${employee.id}`}
          title={"Riwayat Audit & Aktivitas"}
          subtitle={employee.name}
          data={items}
          columns={ACTIVITY_COLUMNS}
          searchPlaceholder={"Cari aktivitas, aktor, kategori..."}
          searchAccessor={(row) =>
            `${row.title} ${row.description} ${row.actor} ${row.category}`
          }
        >
          <Button variant={"outline"} w={"full"}>
            {"Lihat Semua Aktivitas"}
          </Button>
        </SubmenuHistoryModal>
      }
    >
      <EmployeeDetailSubmenuSection title={"Riwayat Audit & Aktivitas"}>
        <VStack gap={2} w={"full"}>
          <HStack gap={2} px={3} flexWrap={"wrap"} w={"full"}>
            {ACTIVITY_FILTERS.map((filter) => (
              <Button
                key={filter.key}
                variant={category === filter.key ? "solid" : "outline"}
                onClick={() => setCategory(filter.key)}
              >
                {filter.label}
              </Button>
            ))}
          </HStack>

          <VStack px={3} py={3} w={"full"}>
            {isEmptyArray(filtered) && (
              <P fontSize={"sm"} color={"fg.subtle"}>
                {"Tidak ada aktivitas pada kategori ini."}
              </P>
            )}

            {!isEmptyArray(filtered) && (
              <Timeline.Root>
                {filtered.slice(0, 6).map((item) => (
                  <ActivityTimelineItem key={item.id} item={item} />
                ))}
              </Timeline.Root>
            )}
          </VStack>
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
