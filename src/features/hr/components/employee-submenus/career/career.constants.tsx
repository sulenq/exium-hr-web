// src/features/hr/components/employee-submenus/career/career.constants.tsx

import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import type { EmployeeCareerItem } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const CAREER_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "kind",
    label: "Jenis Perubahan Karir",
    type: "select",
    defaultValue: "promotion",
    options: [
      { value: "promotion", label: "Promosi" },
      { value: "permanent", label: "Pengangkatan Tetap (PKWTT)" },
      { value: "transfer", label: "Mutasi / Rotasi Unit" },
      { value: "onboarding", label: "Bergabung (Onboarding)" },
    ],
  },
  { name: "title", label: "Judul / Jabatan Baru", type: "text" },
  { name: "effectiveDate", label: "Tanggal Efektif", type: "text" },
  { name: "unitLabel", label: "Unit / Cabang / Site", type: "text" },
  { name: "skNumber", label: "Nomor SK", type: "text" },
];

export const CAREER_COLUMNS: DataViewTableColumn<EmployeeCareerItem>[] = [
  {
    key: "effectiveDate",
    th: "Tanggal Efektif",
    accessor: "effectiveDate",
    sortable: true,
    width: "150px",
  },
  {
    key: "title",
    th: "Jabatan / Perubahan",
    accessor: "title",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "unitLabel",
    th: "Unit / Lokasi",
    accessor: "unitLabel",
    width: "180px",
  },
  {
    key: "skNumber",
    th: "Nomor SK",
    accessor: "skNumber",
    width: "180px",
    cell: (row) => (
      <HStack gap={2} align={"center"}>
        <P fontSize={"sm"} fontFamily={"mono"}>
          {row.skNumber}
        </P>

        <ClipboardButton
          value={row.skNumber}
          aria-label={`Salin nomor SK ${row.skNumber}`}
        />
      </HStack>
    ),
  },
];
