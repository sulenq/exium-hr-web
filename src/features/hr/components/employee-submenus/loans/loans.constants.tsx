// src/features/hr/components/employee-submenus/loans/loans.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { LoanStatus } from "@/features/hr/components/employee-submenus/loans/loan-status";
import type { EmployeeLoanItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const LOAN_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Keterangan Pinjaman / Kas Bon", type: "text" },
  {
    name: "principalLabel",
    label: "Total Pinjaman",
    type: "text",
    placeholder: "Rp 2.000.000",
  },
  {
    name: "monthlyLabel",
    label: "Cicilan per Bulan",
    type: "text",
    placeholder: "Rp 500.000",
  },
  {
    name: "totalInstallments",
    label: "Tenor (Bulan)",
    type: "number",
    min: 1,
    max: 36,
  },
];

export const LOAN_COLUMNS: DataViewTableColumn<EmployeeLoanItem>[] = [
  {
    key: "title",
    th: "Keterangan",
    accessor: "title",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "principalLabel",
    th: "Total Pinjaman",
    accessor: "principalLabel",
    align: "end",
    width: "150px",
  },
  {
    key: "monthlyLabel",
    th: "Cicilan / Bln",
    accessor: "monthlyLabel",
    align: "end",
    width: "140px",
  },
  {
    key: "progress",
    th: "Tenor",
    width: "120px",
    cell: (row) => `${row.paidInstallments} / ${row.totalInstallments} bln`,
  },
  {
    key: "remainingLabel",
    th: "Sisa",
    accessor: "remainingLabel",
    align: "end",
    width: "140px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "110px",
    cell: (row) => <LoanStatus status={row.status} />,
  },
];
