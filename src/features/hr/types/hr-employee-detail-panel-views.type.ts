// src/features/hr/types/hr-employee-detail-panel-views.type.ts

export type HrEmployeeDetailPanelViewProps = {
  employeeId: string;
  onSelectMenu: (sectionKey: string) => void;
};

export type HrEmployeeDetailSubmenuPanelViewProps = {
  employeeId: string;
  sectionKey: string;
};
