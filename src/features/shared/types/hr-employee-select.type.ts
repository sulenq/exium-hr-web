// src/features/shared/types/hr-employee-select.type.ts

import type {
  EmployeeSelectMultipleProps,
  EmployeeSelectSingleProps,
} from "@/features/hr/types/employee-select.type";

export type HrEmployeeSelectProps =
  | (Omit<EmployeeSelectSingleProps, "modalKey"> & {
      modalKey?: string;
    })
  | (Omit<EmployeeSelectMultipleProps, "modalKey"> & {
      modalKey?: string;
    });
