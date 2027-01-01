// src/features/hr/types/attendance-correction-trigger.type.ts

import type { ReactNode } from "react";

export type CreateAttendanceCorrectionTriggerProps = {
  modalKey: string;
  children: ReactNode;
  defaultEmployeeId?: string;
  defaultEmployeeName?: string;
  lockEmployee?: boolean;
  onSuccess?: () => void;
};
