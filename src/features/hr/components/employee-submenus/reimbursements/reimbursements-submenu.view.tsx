// src/features/hr/components/employee-submenus/reimbursements/reimbursements-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { ReimbursementItem } from "@/features/hr/components/employee-submenus/reimbursements/reimbursement-item";
import { ReimbursementsOverview } from "@/features/hr/components/employee-submenus/reimbursements/reimbursements-overview";
import {
  REIMBURSEMENT_COLUMNS,
  REIMB_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/reimbursements/reimbursements.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { ReimbursementsSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const ReimbursementsSubmenuView = (
  props: ReimbursementsSubmenuViewProps,
) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-reimb-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const recentItems = [...items]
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
            title={"Catat Klaim / SPPD"}
            fields={REIMB_FORM_FIELDS}
            isSubmitting={mutations.addReimbursement.isPending}
            onSubmitValues={async (v) => {
              await mutations.addReimbursement.mutateAsync({
                title: String(v.title),
                category: String(v.category) as
                  "Medis" | "Operasional" | "SPPD",
                dateLabel: String(v.dateLabel),
                amountLabel: String(v.amountLabel),
                receiptFile: String(v.receiptFile),
              });
              toast.success("Klaim berhasil dicatat.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Catat Klaim"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-reimb-history-${employee.id}`}
            title={"Riwayat Klaim & SPPD"}
            subtitle={employee.name}
            data={items}
            columns={REIMBURSEMENT_COLUMNS}
            searchPlaceholder={"Cari judul, kategori, lampiran..."}
            searchAccessor={(row) =>
              `${row.title} ${row.category} ${row.receiptFile} ${row.dateLabel}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Klaim & SPPD"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <Box p={4} w={"full"}>
        <ReimbursementsOverview items={items} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Riwayat Klaim & SPPD"}>
        <VStack gap={2} w={"full"}>
          {recentItems.map((item) => (
            <ReimbursementItem
              key={item.id}
              employeeId={employee.id}
              item={item}
              isSubmitting={mutations.decideReimbursement.isPending}
              onDecide={async (decision) => {
                await mutations.decideReimbursement.mutateAsync({
                  id: item.id,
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
