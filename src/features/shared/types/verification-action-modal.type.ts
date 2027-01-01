// src/features/shared/types/verification-action-modal.type.ts

import type { ReactNode } from "react";

export type VerificationDecision = "approve" | "reject";

export type VerificationActionFormValues = {
  decision: VerificationDecision;
  note: string;
};

export type VerificationActionModalProps = {
  modalKey: string;
  children?: ReactNode;
  triggerLabel?: string;
  hideTrigger?: boolean;
  title: string;
  description?: string;
  approveLabel?: string;
  rejectLabel?: string;
  defaultDecision?: VerificationDecision;
  isSubmitting?: boolean;
  onConfirm: (
    decision: VerificationDecision,
    note: string,
  ) => Promise<void> | void;
};
