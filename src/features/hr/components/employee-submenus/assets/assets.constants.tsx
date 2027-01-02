// src/features/hr/components/employee-submenus/assets/assets.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { AssetStatus } from "@/features/hr/components/employee-submenus/assets/asset-status";
import type { EmployeeAssetItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const ASSET_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Aset / Perangkat", type: "text" },
  {
    name: "assetCode",
    label: "Kode Aset",
    type: "text",
    placeholder: "AST-LPT-0123",
  },
  { name: "serialNumber", label: "Serial Number", type: "text" },
  { name: "handedOverAt", label: "Tanggal Serah Terima", type: "text" },
  {
    name: "condition",
    label: "Kondisi",
    type: "select",
    defaultValue: "Baik",
    options: [
      { value: "Baik", label: "Baik" },
      { value: "Perlu Servis", label: "Perlu Servis" },
    ],
  },
];

export const ASSET_COLUMNS: DataViewTableColumn<EmployeeAssetItem>[] = [
  {
    key: "assetCode",
    th: "Kode Aset",
    accessor: "assetCode",
    width: "140px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.assetCode}
      </P>
    ),
  },
  {
    key: "name",
    th: "Nama Aset",
    accessor: "name",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "serialNumber",
    th: "Serial Number",
    accessor: "serialNumber",
    width: "160px",
  },
  {
    key: "handedOverAt",
    th: "Serah Terima",
    accessor: "handedOverAt",
    width: "130px",
  },
  {
    key: "condition",
    th: "Kondisi",
    accessor: "condition",
    width: "130px",
    cell: (row) => (
      <P
        fontSize={"sm"}
        color={row.condition === "Baik" ? "fg.muted" : "orange.fg"}
      >
        {row.condition}
      </P>
    ),
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => <AssetStatus status={row.status} />,
  },
];
