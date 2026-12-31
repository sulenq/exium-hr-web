// src/features/shared/components/hr-employee.select.tsx

import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import type { FocusSelectOption } from "@/design-system/components/input/focus-select/focus-select.type";
import type { HrEmployeeSelectProps } from "@/features/shared/types/hr-employee-select.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";

const FALLBACK_EMPLOYEE_OPTIONS: FocusSelectOption[] = DUMMY_EMPLOYEE_ITEMS.map(
  (emp) => ({
    value: emp.id,
    label: `${emp.name} (${emp.nip})`,
    description: `${emp.role} • ${emp.department}`,
  }),
);

export const HrEmployeeSelect = (props: HrEmployeeSelectProps) => {
  // Props
  const {
    modalKey = "hr-employee-select-modal",
    placeholder = "Pilih karyawan...",
    w = "full",
    ...restProps
  } = props;

  return (
    <FocusSelectInput
      modalKey={modalKey}
      placeholder={placeholder}
      options={FALLBACK_EMPLOYEE_OPTIONS}
      w={w}
      {...restProps}
    />
  );
};

