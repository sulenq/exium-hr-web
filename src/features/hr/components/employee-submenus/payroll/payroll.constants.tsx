// src/features/hr/components/employee-submenus/payroll/payroll.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { PayrollStatus } from "@/features/hr/components/employee-submenus/payroll/payroll-status";
import type { EmployeePayrollHistoryItem } from "@/features/hr/types/employee-submenus.type";

export const PAYROLL_HISTORY_COLUMNS: DataViewTableColumn<EmployeePayrollHistoryItem>[] =
  [
    {
      key: "periodLabel",
      th: "Periode",
      accessor: "periodLabel",
      sortable: true,
      width: "minmax(160px, 1fr)",
      cell: (row) => <P fontWeight={"medium"}>{row.periodLabel}</P>,
    },
    {
      key: "grossAmount",
      th: "Bruto",
      accessor: "grossAmount",
      align: "end",
      width: "150px",
    },
    {
      key: "deductionAmount",
      th: "Potongan",
      accessor: "deductionAmount",
      align: "end",
      width: "140px",
    },
    {
      key: "netAmount",
      th: "Take Home Pay",
      accessor: "netAmount",
      align: "end",
      width: "160px",
      cell: (row) => (
        <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
          {row.netAmount}
        </P>
      ),
    },
    {
      key: "paidAtLabel",
      th: "Tanggal Bayar",
      accessor: "paidAtLabel",
      width: "140px",
    },
    {
      key: "status",
      th: "Status",
      accessor: "status",
      align: "start",
      width: "120px",
      cell: (row) => <PayrollStatus status={row.status} />,
    },
  ];
