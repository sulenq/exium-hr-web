// src/features/hr/components/hr.employee-detail.panel-views.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { Center } from "@/design-system/components/layout/center/center";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import {
  HrEmployeeDetailContextPanel,
  HrEmployeeDetailSubmenuContextPanel,
} from "@/features/hr/components/hr.employee-detail.context-panel";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import { useEmployeeDetailQuery } from "@/features/hr/hooks/use-employees.query";
import type {
  HrEmployeeDetailPanelViewProps,
  HrEmployeeDetailSubmenuPanelViewProps,
} from "@/features/hr/types/hr-employee-detail-panel-views.type";

function toEmployeeSummary(employee: {
  id: string;
  nip: string;
  name: string;
  role: string;
  department: string;
  branch: string;
  statusLabel: string;
  colorPalette: string;
}) {
  return {
    id: employee.id,
    nip: employee.nip,
    name: employee.name,
    role: employee.role,
    department: employee.department,
    branch: employee.branch,
    status: employee.statusLabel,
    colorPalette: employee.colorPalette,
  };
}

const PanelLoading = (props: { title: string }) => {
  // Props
  const { title } = props;

  return (
    <>
      <ContextPanel.Header>
        <ContextPanel.Title>{title}</ContextPanel.Title>
      </ContextPanel.Header>

      <ContextPanel.Body>
        <VStack gap={3} w={"full"}>
          <Skeleton h={"120px"} w={"full"} />

          <Skeleton h={"56px"} w={"full"} />

          <Skeleton h={"56px"} w={"full"} />
        </VStack>
      </ContextPanel.Body>
    </>
  );
};

export const HrEmployeeDetailPanelView = (
  props: HrEmployeeDetailPanelViewProps,
) => {
  // Props
  const { employeeId, onSelectMenu } = props;

  // Hooks
  const {
    data: employee,
    isLoading,
    isError,
    refetch,
  } = useEmployeeDetailQuery(employeeId);

  if (isLoading) return <PanelLoading title={"Detail Karyawan"} />;

  if (isError || !employee) {
    return (
      <>
        <ContextPanel.Header>
          <ContextPanel.Title>{"Detail Karyawan"}</ContextPanel.Title>
        </ContextPanel.Header>

        <ContextPanel.Body>
          <Center py={8} w={"full"}>
            <StateRetry
              title={"Gagal memuat detail karyawan"}
              description={"Terjadi kendala saat mengambil data karyawan."}
              onRetry={() => {
                void refetch();
              }}
            />
          </Center>
        </ContextPanel.Body>
      </>
    );
  }

  return (
    <HrEmployeeDetailContextPanel
      employee={toEmployeeSummary(employee)}
      employeeRecord={employee}
      onSelectMenu={onSelectMenu}
    />
  );
};

export const HrEmployeeDetailSubmenuPanelView = (
  props: HrEmployeeDetailSubmenuPanelViewProps,
) => {
  // Props
  const { employeeId, sectionKey } = props;

  // Hooks
  const {
    data: employee,
    isLoading,
    isError,
    refetch,
  } = useEmployeeDetailQuery(employeeId);

  // Derived Values
  const menu = EMPLOYEE_SUBMENUS.find((item) => item.key === sectionKey);

  if (!menu) return null;
  if (isLoading) return <PanelLoading title={menu.title} />;

  if (isError || !employee) {
    return (
      <>
        <ContextPanel.Header>
          <ContextPanel.Title>{menu.title}</ContextPanel.Title>
        </ContextPanel.Header>

        <ContextPanel.Body>
          <Center py={8} w={"full"}>
            <StateRetry
              title={`Gagal memuat ${menu.title}`}
              description={"Terjadi kendala saat mengambil data karyawan."}
              onRetry={() => {
                void refetch();
              }}
            />
          </Center>
        </ContextPanel.Body>
      </>
    );
  }

  const summary = toEmployeeSummary(employee);

  if (menu.key === "profile") {
    return (
      <HrEmployeeDetailProfileContextPanel
        employee={summary}
        employeeRecord={employee}
      />
    );
  }

  return <HrEmployeeDetailSubmenuContextPanel employee={summary} menu={menu} />;
};
