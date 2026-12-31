// src/features/shared/types/approval-action-modal.type.ts

export type ApprovalActionMode = "approve" | "reject";

export type ApprovalActionModalProps = {
  modalKey: string;
  mode: ApprovalActionMode;
  title: string;
  description?: string;
  confirmLabel?: string;
  isSubmitting?: boolean;
  onConfirm: (note: string) => Promise<void> | void;
};

export type ApprovalActionFormValues = {
  note: string;
};

