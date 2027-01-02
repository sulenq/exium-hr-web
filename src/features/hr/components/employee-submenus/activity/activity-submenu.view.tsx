// src/features/hr/components/employee-submenus/activity/activity-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type {
  ActivitySubmenuViewProps,
  EmployeeActivityItem,
} from "@/features/hr/types/employee-submenus.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import {
  CheckCircleIcon,
  CurrencyCircleDollarIcon,
  FilesIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

const ACTIVITY_FILTERS: {
  key: "all" | EmployeeActivityItem["category"];
  label: string;
}[] = [
  { key: "all", label: "Semua" },
  { key: "document", label: "Dokumen" },
  { key: "approval", label: "Approval" },
  { key: "payroll", label: "Payroll" },
  { key: "profile", label: "Profil" },
];

function getActivityMeta(category: EmployeeActivityItem["category"]) {
  if (category === "document") {
    return { icon: FilesIcon, color: "orange" };
  }
  if (category === "approval") {
    return { icon: CheckCircleIcon, color: "green" };
  }
  if (category === "payroll") {
    return { icon: CurrencyCircleDollarIcon, color: "blue" };
  }
  return { icon: UserIcon, color: "neutral" };
}

const ACTIVITY_COLUMNS: DataViewTableColumn<EmployeeActivityItem>[] = [
  {
    key: "timestampLabel",
    th: "Waktu",
    accessor: "timestampLabel",
    sortable: true,
    width: "160px",
  },
  {
    key: "category",
    th: "Kategori",
    accessor: "category",
    width: "120px",
    cell: (row) => {
      const meta = getActivityMeta(row.category);
      return (
        <Badge variant={"subtle"} colorPalette={meta.color}>
          {row.category}
        </Badge>
      );
    },
  },
  {
    key: "title",
    th: "Aktivitas",
    accessor: "title",
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "description",
    th: "Detail",
    accessor: "description",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "actor",
    th: "Oleh",
    accessor: "actor",
    width: "160px",
  },
];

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
    <SubmenuPanelLayout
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
      <SubmenuSection title={"Riwayat Audit & Aktivitas"}>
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
                {filtered.slice(0, 6).map((item) => {
                  const meta = getActivityMeta(item.category);
                  return (
                    <Timeline.Item key={item.id}>
                      <Timeline.Connector>
                        <Timeline.Separator />

                        <Timeline.Indicator
                          bg={`${meta.color}.subtle`}
                          color={`${meta.color}.fg`}
                        >
                          <AppIcon icon={meta.icon} />
                        </Timeline.Indicator>
                      </Timeline.Connector>

                      <Timeline.Content pb={4}>
                        <Timeline.Title>{item.title}</Timeline.Title>

                        <Timeline.Description>
                          {item.description}
                        </Timeline.Description>

                        <P fontSize={"sm"} color={"fg.subtle"} mt={1}>
                          {`${item.actor} • ${item.timestampLabel}`}
                        </P>
                      </Timeline.Content>
                    </Timeline.Item>
                  );
                })}
              </Timeline.Root>
            )}
          </VStack>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
