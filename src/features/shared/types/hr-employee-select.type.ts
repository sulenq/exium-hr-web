// src/features/shared/types/hr-employee-select.type.ts

import type { FocusSelectInputProps } from "@/design-system/components/input/focus-select/focus-select.type";

export type HrEmployeeSelectProps = Omit<
  FocusSelectInputProps,
  "options" | "modalKey"
> & {
  modalKey?: string;
};

