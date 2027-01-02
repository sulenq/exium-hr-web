// src/features/hr/components/employee-submenus/family/family.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import { P } from "@/design-system/components/typography/p/p";
import type { EmployeeFamilyMember } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const FAMILY_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Lengkap", type: "text" },
  {
    name: "relation",
    label: "Hubungan Keluarga",
    type: "select",
    defaultValue: "Pasangan",
    options: [
      { value: "Pasangan", label: "Suami / Istri" },
      { value: "Anak", label: "Anak" },
      { value: "Orang Tua", label: "Orang Tua" },
      { value: "Saudara Kandung", label: "Saudara Kandung" },
    ],
  },
  { name: "phone", label: "No. Telepon", type: "text", optional: true },
  { name: "occupation", label: "Pekerjaan", type: "text", optional: true },
  {
    name: "isEmergencyContact",
    label: "Jadikan Kontak Darurat",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "isBpjsCovered",
    label: "Tanggungan BPJS Kesehatan",
    type: "switch",
    defaultValue: true,
  },
];

export const FAMILY_COLUMNS: DataViewTableColumn<EmployeeFamilyMember>[] = [
  {
    key: "name",
    th: "Nama",
    accessor: "name",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "relation",
    th: "Hubungan",
    accessor: "relation",
    width: "130px",
  },
  {
    key: "phone",
    th: "No. Telepon",
    accessor: "phone",
    width: "150px",
  },
  {
    key: "occupation",
    th: "Pekerjaan",
    accessor: "occupation",
    width: "160px",
  },
  {
    key: "isBpjsCovered",
    th: "BPJS",
    accessor: "isBpjsCovered",
    width: "110px",
    cell: (row) => (
      <StatusLabel colorPalette={row.isBpjsCovered ? "green" : "neutral"}>
        {row.isBpjsCovered ? "Ya" : "Tidak"}
      </StatusLabel>
    ),
  },
];
