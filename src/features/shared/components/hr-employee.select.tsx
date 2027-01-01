// src/features/shared/components/hr-employee.select.tsx

import { EmployeeSelect } from "@/features/hr/components/employee-select/employee-select";
import type {
  EmployeeSelectMultipleProps,
  EmployeeSelectSingleProps,
} from "@/features/hr/types/employee-select.type";
import type { HrEmployeeSelectProps } from "@/features/shared/types/hr-employee-select.type";

export const HrEmployeeSelect = (props: HrEmployeeSelectProps) => {
  // Props
  const {
    modalKey = "hr-employee-select-modal",
    placeholder = "Pilih karyawan...",
    w = "full",
    ...restProps
  } = props;

  const isSingle =
    restProps.multiple === false ||
    (restProps.multiple === undefined && restProps.mode === "single");

  if (isSingle) {
    return (
      <EmployeeSelect
        {...(restProps as Omit<EmployeeSelectSingleProps, "modalKey">)}
        modalKey={modalKey}
        placeholder={placeholder}
        w={w}
        multiple={false}
      />
    );
  }

  return (
    <EmployeeSelect
      {...(restProps as Omit<EmployeeSelectMultipleProps, "modalKey">)}
      modalKey={modalKey}
      placeholder={placeholder}
      w={w}
      multiple={true}
    />
  );
};
