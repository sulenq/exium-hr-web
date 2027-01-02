// src/features/hr/components/employee-submenus/documents/document-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { DocumentStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeDocumentItem } from "@/features/hr/types/employee-submenus.type";

const DOCUMENT_STATUS_MAP: Record<
  EmployeeDocumentItem["status"],
  { label: string; colorPalette: string }
> = {
  verified: { label: "Terverifikasi", colorPalette: "green" },
  pending_verification: { label: "Perlu Verifikasi", colorPalette: "orange" },
  missing: { label: "Belum Ada", colorPalette: "red" },
  rejected: { label: "Ditolak", colorPalette: "red" },
};

export const DocumentStatus = (props: DocumentStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = DOCUMENT_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
