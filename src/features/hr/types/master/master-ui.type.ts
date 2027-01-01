// src/features/hr/types/master/master-ui.type.ts

import type { ReactNode } from "react";

export type MasterFormFieldOption = {
  value: string;
  label: string;
};

export type MasterFormFieldDef = {
  name: string;
  label: string;
  type:
    | "text"
    | "number"
    | "textarea"
    | "select"
    | "switch"
    | "date"
    | "time"
    | "employee";
  placeholder?: string;
  optional?: boolean;
  options?: MasterFormFieldOption[];
  defaultValue?: string | number | boolean;
  min?: number;
  max?: number;
};

export type MasterFormModalProps = {
  modalKey: string;
  children?: ReactNode;
  title: string;
  submitLabel?: string;
  fields: MasterFormFieldDef[];
  initialValues?: Record<string, string | number | boolean | null | undefined>;
  isSubmitting?: boolean;
  onSubmitValues: (
    values: Record<string, string | number | boolean>,
  ) => Promise<void> | void;
};
