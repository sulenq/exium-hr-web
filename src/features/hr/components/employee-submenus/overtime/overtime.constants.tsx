// src/features/hr/components/employee-submenus/overtime/overtime.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { OvertimeStatus } from "@/features/hr/components/employee-submenus/overtime/overtime-status";
import type { EmployeeOvertimeItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const OVERTIME_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "dateLabel", label: "Tanggal Lembur", type: "text" },
  {
    name: "timeRange",
    label: "Rentang Jam",
    type: "text",
    placeholder: "17:00 – 20:00",
  },
  { name: "hours", label: "Durasi (Jam)", type: "number", min: 1, max: 12 },
  { name: "reason", label: "Kegiatan", type: "textarea" },
];

export const OVERTIME_COLUMNS: DataViewTableColumn<EmployeeOvertimeItem>[] = [
  {
    key: "splNumber",
    th: "No. SPL",
    accessor: "splNumber",
    width: "160px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.splNumber}
      </P>
    ),
  },
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "dateLabel",
    sortable: true,
    width: "130px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "timeRange",
    th: "Jam",
    accessor: "timeRange",
    width: "130px",
  },
  {
    key: "hours",
    th: "Durasi",
    accessor: "hours",
    align: "end",
    width: "90px",
    cell: (row) => `${row.hours} jam`,
  },
  {
    key: "estimatedPay",
    th: "Estimasi Upah",
    accessor: "estimatedPay",
    align: "end",
    width: "130px",
  },
  {
    key: "reason",
    th: "Kegiatan",
    accessor: "reason",
    width: "minmax(180px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => <OvertimeStatus status={row.status} />,
  },
];
