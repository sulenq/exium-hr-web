// src/features/hr/components/employee-submenus/reimbursements/reimbursements.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { ReimbursementStatus } from "@/features/hr/components/employee-submenus/reimbursements/reimbursement-status";
import type { EmployeeReimbursementItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const REIMB_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Judul Klaim / SPPD", type: "text" },
  {
    name: "category",
    label: "Kategori",
    type: "select",
    defaultValue: "Medis",
    options: [
      { value: "Medis", label: "Medis" },
      { value: "Operasional", label: "Operasional" },
      { value: "SPPD", label: "Perjalanan Dinas (SPPD)" },
    ],
  },
  { name: "dateLabel", label: "Tanggal", type: "text" },
  {
    name: "amountLabel",
    label: "Nominal (Rp)",
    type: "text",
    placeholder: "Rp 250.000",
  },
  {
    name: "receiptFile",
    label: "Lampiran Kwitansi",
    type: "text",
    placeholder: "kwitansi.jpg",
  },
];

export const REIMBURSEMENT_COLUMNS: DataViewTableColumn<EmployeeReimbursementItem>[] =
  [
    {
      key: "dateLabel",
      th: "Tanggal",
      accessor: "dateLabel",
      sortable: true,
      width: "130px",
    },
    {
      key: "title",
      th: "Judul Klaim / SPPD",
      accessor: "title",
      width: "minmax(200px, 1fr)",
      cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
    },
    {
      key: "category",
      th: "Kategori",
      accessor: "category",
      width: "130px",
    },
    {
      key: "amountLabel",
      th: "Nominal",
      accessor: "amountLabel",
      align: "end",
      width: "140px",
    },
    {
      key: "receiptFile",
      th: "Lampiran",
      accessor: "receiptFile",
      width: "160px",
    },
    {
      key: "status",
      th: "Status",
      accessor: "status",
      align: "start",
      width: "120px",
      cell: (row) => <ReimbursementStatus status={row.status} />,
    },
  ];
