// src/features/hr/components/employee-submenus/leave/leave.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { LeaveStatus } from "@/features/hr/components/employee-submenus/leave/leave-status";
import type { EmployeeLeaveItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const LEAVE_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "type",
    label: "Jenis Cuti / Izin",
    type: "select",
    defaultValue: "Cuti Tahunan",
    options: [
      { value: "Cuti Tahunan", label: "Cuti Tahunan" },
      { value: "Izin Sakit", label: "Izin Sakit" },
      { value: "Cuti Khusus", label: "Cuti Khusus" },
    ],
  },
  { name: "dateRange", label: "Tanggal / Rentang", type: "text" },
  { name: "days", label: "Durasi (Hari)", type: "number", min: 1, max: 30 },
  { name: "reason", label: "Alasan", type: "textarea" },
];

export const LEAVE_COLUMNS: DataViewTableColumn<EmployeeLeaveItem>[] = [
  {
    key: "type",
    th: "Jenis Cuti",
    accessor: "type",
    sortable: true,
    width: "150px",
    cell: (row) => <P fontWeight={"medium"}>{row.type}</P>,
  },
  {
    key: "dateRange",
    th: "Rentang Tanggal",
    accessor: "dateRange",
    width: "170px",
  },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    align: "end",
    width: "100px",
    cell: (row) => `${row.days} hr`,
  },
  {
    key: "reason",
    th: "Alasan",
    accessor: "reason",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "130px",
    cell: (row) => <LeaveStatus status={row.status} />,
  },
];
