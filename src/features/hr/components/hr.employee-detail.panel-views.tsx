// src/features/hr/components/hr.employee-detail.panel-views.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { Center } from "@/design-system/components/layout/center/center";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import {
  HrEmployeeDetailContextPanel,
  HrEmployeeDetailSubmenuContextPanel,
} from "@/features/hr/components/hr.employee-detail.context-panel";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { EMPLOYEE_FORM_FIELDS } from "@/features/hr/constants/hr-employee-form-fields.constant";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import {
  useEmployeeDetailQuery,
  useUpdateEmployeeMutation,
} from "@/features/hr/hooks/use-employees.query";
import type { EmployeeStatus } from "@/features/hr/types/employees.type";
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
  const editModalKey = `hr-employee-panel-edit-${employeeId}`;
  const {
    data: employee,
    isLoading,
    isError,
    refetch,
  } = useEmployeeDetailQuery(employeeId);
  const { open: openEditModal } = usePopDisclosure({ modalKey: editModalKey });
  const updateMutation = useUpdateEmployeeMutation();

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
    <>
      <HrEmployeeDetailContextPanel
        employee={toEmployeeSummary(employee)}
        onSelectMenu={onSelectMenu}
        onEdit={openEditModal}
      />

      <MasterFormModal
        modalKey={editModalKey}
        title={"Edit Karyawan"}
        fields={EMPLOYEE_FORM_FIELDS}
        initialValues={{
          nip: employee.nip,
          name: employee.name,
          role: employee.role,
          department: employee.department,
          branch: employee.branch,
          email: employee.email,
          phone: employee.phone,
          lastEducationInstitution: employee.lastEducationInstitution,
          lastEducationMajor: employee.lastEducationMajor,
          status: employee.status,
        }}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          await updateMutation.mutateAsync({
            id: employee.id,
            payload: {
              nip: String(v.nip),
              name: String(v.name),
              role: String(v.role),
              department: String(v.department),
              branch: String(v.branch),
              email: String(v.email || ""),
              phone: String(v.phone || ""),
              lastEducationInstitution: String(
                v.lastEducationInstitution || "",
              ),
              lastEducationMajor: String(v.lastEducationMajor || ""),
              status: String(v.status) as EmployeeStatus,
            },
          });
          toast.success(`Data ${String(v.name)} berhasil diperbarui.`);
        }}
      />
    </>
  );
};

export const HrEmployeeDetailSubmenuPanelView = (
  props: HrEmployeeDetailSubmenuPanelViewProps,
) => {
  // Props
  const { employeeId, sectionKey } = props;

  // Hooks
  const editModalKey = `hr-employee-panel-edit-${employeeId}`;
  const {
    data: employee,
    isLoading,
    isError,
    refetch,
  } = useEmployeeDetailQuery(employeeId);
  const { open: openEditModal } = usePopDisclosure({ modalKey: editModalKey });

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
        onEdit={openEditModal}
      />
    );
  }

  return <HrEmployeeDetailSubmenuContextPanel employee={summary} menu={menu} />;
};
