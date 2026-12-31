// src/features/hr/types/data-transfer.type.ts

import type { PaginatedParams } from "@/shared/types/common-response.type";

export type DataTransferEntityDef = {
  key: string;
  label: string;
  columns: string[];
};

export type DataTransferJobRecord = {
  id: string;
  timestamp: string;
  direction: "Impor" | "Ekspor";
  directionPalette: string;
  entity: string;
  fileName: string;
  rowsSummary: string;
  actor: string;
  status: string;
  colorPalette: string;
};

export type DataTransferImportPreview = {
  previewId: string;
  entity: string;
  validCount: number;
  errorRows: { rowNumber: number; message: string }[];
};

export type DataTransferQueryParams = PaginatedParams & {
  direction?: "Impor" | "Ekspor";
  entity?: string;
};

