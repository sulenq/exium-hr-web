// src/features/hr/components/employee-submenus/licenses/licenses.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { LicenseStatus } from "@/features/hr/components/employee-submenus/licenses/license-status";
import type { EmployeeLicenseItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const LICENSE_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Sertifikasi / Lisensi", type: "text" },
  { name: "issuer", label: "Lembaga Penerbit", type: "text" },
  { name: "licenseNumber", label: "Nomor Sertifikat / STR", type: "text" },
  {
    name: "expiryLabel",
    label: "Berlaku Sampai",
    type: "text",
    placeholder: "Des 2028",
  },
];

export const LICENSE_COLUMNS: DataViewTableColumn<EmployeeLicenseItem>[] = [
  {
    key: "name",
    th: "Sertifikasi / Lisensi",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "issuer",
    th: "Penerbit",
    accessor: "issuer",
    width: "180px",
  },
  {
    key: "licenseNumber",
    th: "Nomor Sertifikat",
    accessor: "licenseNumber",
    width: "180px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.licenseNumber}
      </P>
    ),
  },
  {
    key: "expiryLabel",
    th: "Berlaku s/d",
    accessor: "expiryLabel",
    width: "130px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "130px",
    cell: (row) => <LicenseStatus status={row.status} />,
  },
];
