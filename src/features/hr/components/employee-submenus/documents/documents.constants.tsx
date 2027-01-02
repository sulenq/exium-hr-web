// src/features/hr/components/employee-submenus/documents/documents.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { DocumentStatus } from "@/features/hr/components/employee-submenus/documents/document-status";
import type { EmployeeDocumentItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const DOC_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "slotName", label: "Jenis / Nama Dokumen", type: "text" },
  {
    name: "fileName",
    label: "Nama File",
    type: "text",
    placeholder: "mcu-2026.pdf",
  },
  {
    name: "isMandatory",
    label: "Dokumen Wajib (Perlu Verifikasi)",
    type: "switch",
    defaultValue: true,
  },
  { name: "note", label: "Catatan", type: "textarea", optional: true },
];

export const DOCUMENT_COLUMNS: DataViewTableColumn<EmployeeDocumentItem>[] = [
  {
    key: "slotName",
    th: "Jenis Dokumen",
    accessor: "slotName",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.slotName}</P>,
  },
  {
    key: "fileName",
    th: "File",
    accessor: "fileName",
    width: "minmax(180px, 1fr)",
  },
  {
    key: "isMandatory",
    th: "Kewajiban",
    accessor: "isMandatory",
    width: "100px",
    cell: (row) => (
      <P fontSize={"sm"} color={row.isMandatory ? "fg" : "fg.subtle"}>
        {row.isMandatory ? "Wajib" : "Opsional"}
      </P>
    ),
  },
  {
    key: "updatedAtLabel",
    th: "Diperbarui",
    accessor: "updatedAtLabel",
    width: "130px",
  },
  {
    key: "updatedBy",
    th: "Oleh",
    accessor: "updatedBy",
    width: "150px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "150px",
    cell: (row) => <DocumentStatus status={row.status} />,
  },
];
