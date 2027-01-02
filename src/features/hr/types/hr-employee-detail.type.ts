// src/features/hr/types/hr-employee-detail.type.ts

import type { EmployeeRecord } from "@/features/hr/types/employees.type";
import type { DetailSectionField } from "@/features/shared/types/detail-section-card.type";
import type { Icon } from "@phosphor-icons/react";

export type HrEmployeeSummary = {
  id: string;
  nip: string;
  name: string;
  role: string;
  department: string;
  branch: string;
  status: string;
  colorPalette: string;
};

export type HrEmployeeSubmenuItem = {
  key: string;
  icon: Icon;
  colorPalette: string;
  title: string;
  description: string;
};

export type HrEmployeeSubmenuGroup = {
  key: string;
  title: string;
  items: readonly HrEmployeeSubmenuItem[];
};

export type HrEmployeeDetailContextPanelProps = {
  employee: HrEmployeeSummary;
  employeeRecord?: EmployeeRecord;
  onSelectMenu?: (menuKey: string) => void;
};

export type HrEmployeeDetailSubmenuContextPanelProps = {
  employee: HrEmployeeSummary;
  menu: HrEmployeeSubmenuItem;
};

export type HrEmployeeProfileField = DetailSectionField;

export type HrEmployeeProfileSection = {
  key: string;
  title: string;
  icon: Icon;
  fields: readonly HrEmployeeProfileField[];
};

export type HrEmployeeProfileData = {
  personal: readonly HrEmployeeProfileField[];
  identity: readonly HrEmployeeProfileField[];
  contact: readonly HrEmployeeProfileField[];
  address: readonly HrEmployeeProfileField[];
  bank: readonly HrEmployeeProfileField[];
  educationAndPhysical: readonly HrEmployeeProfileField[];
  metadata: readonly HrEmployeeProfileField[];
};

export type HrEmployeeDetailProfileContextPanelProps = {
  employee: HrEmployeeSummary;
  employeeRecord?: EmployeeRecord;
};
