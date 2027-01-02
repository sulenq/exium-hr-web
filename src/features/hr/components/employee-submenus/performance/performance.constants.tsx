// src/features/hr/components/employee-submenus/performance/performance.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { PerformanceKindStatus } from "@/features/hr/components/employee-submenus/performance/performance-kind-status";
import type { EmployeePerformanceItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const PERFORMANCE_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "kind",
    label: "Jenis Catatan",
    type: "select",
    defaultValue: "review",
    options: [
      { value: "review", label: "Evaluasi KPI" },
      { value: "appreciation", label: "Apresiasi / Penghargaan" },
      { value: "warning", label: "Teguran / Surat Peringatan (SP)" },
    ],
  },
  {
    name: "period",
    label: "Periode / Tanggal",
    type: "text",
    placeholder: "Q1 2027",
  },
  {
    name: "score",
    label: "Skor KPI (0–100)",
    type: "number",
    min: 0,
    max: 100,
    defaultValue: 85,
  },
  {
    name: "grade",
    label: "Predikat / Grade",
    type: "select",
    defaultValue: "B+",
    options: [
      { value: "A", label: "A — Sangat Baik" },
      { value: "A-", label: "A-" },
      { value: "B+", label: "B+ — Baik" },
      { value: "B", label: "B" },
      { value: "C", label: "C — Perlu Pembinaan" },
      { value: "SP1", label: "SP 1" },
      { value: "SP2", label: "SP 2" },
    ],
  },
  { name: "evaluator", label: "Penilai / Pemberi Catatan", type: "text" },
  { name: "note", label: "Catatan Evaluasi", type: "textarea" },
];

export const PERFORMANCE_COLUMNS: DataViewTableColumn<EmployeePerformanceItem>[] =
  [
    {
      key: "period",
      th: "Periode",
      accessor: "period",
      sortable: true,
      width: "140px",
      cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
    },
    {
      key: "kind",
      th: "Jenis",
      accessor: "kind",
      width: "150px",
      cell: (row) => <PerformanceKindStatus kind={row.kind} />,
    },
    {
      key: "score",
      th: "Skor",
      accessor: "score",
      sortable: true,
      align: "end",
      width: "110px",
      cell: (row) => `${row.score} (${row.grade})`,
    },
    {
      key: "evaluator",
      th: "Penilai",
      accessor: "evaluator",
      width: "180px",
    },
    {
      key: "note",
      th: "Catatan",
      accessor: "note",
      width: "minmax(220px, 1fr)",
    },
  ];
