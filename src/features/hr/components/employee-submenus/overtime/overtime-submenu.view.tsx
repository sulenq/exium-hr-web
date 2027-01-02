// src/features/hr/components/employee-submenus/overtime/overtime-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { OvertimeItem } from "@/features/hr/components/employee-submenus/overtime/overtime-item";
import { OvertimeOverview } from "@/features/hr/components/employee-submenus/overtime/overtime-overview";
import {
  OVERTIME_COLUMNS,
  OVERTIME_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/overtime/overtime.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { OvertimeSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const OvertimeSubmenuView = (props: OvertimeSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const modalKey = `emp-ot-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const recentItems = [...data.items]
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
            title={"Input Lembur / SPL Manual"}
            fields={OVERTIME_FORM_FIELDS}
            isSubmitting={mutations.addOvertime.isPending}
            onSubmitValues={async (v) => {
              await mutations.addOvertime.mutateAsync({
                dateLabel: String(v.dateLabel),
                timeRange: String(v.timeRange),
                hours: Number(v.hours),
                reason: String(v.reason),
                estimatedPay: `Rp ${(Number(v.hours) * 70000).toLocaleString("id-ID")}`,
              });
              toast.success("SPL lembur berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Input SPL"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-ot-history-${employee.id}`}
            title={"Riwayat SPL & Lembur"}
            subtitle={employee.name}
            data={data.items}
            columns={OVERTIME_COLUMNS}
            searchPlaceholder={"Cari nomor SPL, tanggal, kegiatan..."}
            searchAccessor={(row) =>
              `${row.splNumber} ${row.dateLabel} ${row.reason}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua SPL & Lembur"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <Box p={4} w={"full"}>
        <OvertimeOverview data={data} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Daftar SPL & Lembur"}>
        <VStack gap={2} w={"full"}>
          {recentItems.map((item) => (
            <OvertimeItem
              key={item.id}
              employeeId={employee.id}
              item={item}
              isSubmitting={mutations.decideOvertime.isPending}
              onDecide={async (decision) => {
                await mutations.decideOvertime.mutateAsync({
                  itemId: item.id,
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
