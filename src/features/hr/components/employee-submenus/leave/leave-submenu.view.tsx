// src/features/hr/components/employee-submenus/leave/leave-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { LeaveItem } from "@/features/hr/components/employee-submenus/leave/leave-item";
import { LeaveOverview } from "@/features/hr/components/employee-submenus/leave/leave-overview";
import {
  LEAVE_COLUMNS,
  LEAVE_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/leave/leave.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { LeaveSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const LeaveSubmenuView = (props: LeaveSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const modalKey = `emp-leave-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const recentRequests = [...data.requests]
    .sort((a, b) => {
      const aPending = a.status === "pending" ? 0 : 1;
      const bPending = b.status === "pending" ? 0 : 1;
      return aPending - bPending;
    })
    .slice(0, 4);

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Input Pengajuan Cuti Manual"}
            fields={LEAVE_FORM_FIELDS}
            isSubmitting={mutations.addLeaveRequest.isPending}
            onSubmitValues={async (v) => {
              await mutations.addLeaveRequest.mutateAsync({
                type: String(v.type),
                dateRange: String(v.dateRange),
                days: Number(v.days),
                reason: String(v.reason),
              });
              toast.success("Pengajuan cuti berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Input Cuti"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-leave-history-${employee.id}`}
            title={"Riwayat Pengajuan Cuti"}
            subtitle={employee.name}
            data={data.requests}
            columns={LEAVE_COLUMNS}
            searchPlaceholder={"Cari jenis cuti, tanggal, alasan..."}
            searchAccessor={(row) =>
              `${row.type} ${row.dateRange} ${row.reason}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Riwayat Cuti"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <Box p={4} w={"full"}>
        <LeaveOverview data={data} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Riwayat Pengajuan Cuti"}>
        <VStack gap={2} w={"full"}>
          {recentRequests.map((request) => (
            <LeaveItem
              key={request.id}
              employeeId={employee.id}
              request={request}
              isSubmitting={mutations.decideLeaveRequest.isPending}
              onDecide={async (decision) => {
                await mutations.decideLeaveRequest.mutateAsync({
                  requestId: request.id,
                  decision,
                });
              }}
            />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
