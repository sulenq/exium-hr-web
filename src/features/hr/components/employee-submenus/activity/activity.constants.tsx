// src/features/hr/components/employee-submenus/activity/activity.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { ActivityCategoryLabel } from "@/features/hr/components/employee-submenus/activity/activity-category-label";
import type { EmployeeActivityItem } from "@/features/hr/types/employee-submenus.type";

export const ACTIVITY_FILTERS: {
  key: "all" | EmployeeActivityItem["category"];
  label: string;
}[] = [
  { key: "all", label: "Semua" },
  { key: "document", label: "Dokumen" },
  { key: "approval", label: "Approval" },
  { key: "payroll", label: "Payroll" },
  { key: "profile", label: "Profil" },
];

export const ACTIVITY_COLUMNS: DataViewTableColumn<EmployeeActivityItem>[] = [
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
    width: "130px",
    cell: (row) => <ActivityCategoryLabel category={row.category} />,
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
