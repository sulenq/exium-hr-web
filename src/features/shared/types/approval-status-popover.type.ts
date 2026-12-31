// src/features/shared/types/approval-status-popover.type.ts

import type { ApprovalSummary } from "@/shared/types/approval.type";

export type ApprovalStatusPopoverProps = {
  summary?: ApprovalSummary | null;
  fallbackLabel?: string;
  fallbackColorPalette?: string;
};

