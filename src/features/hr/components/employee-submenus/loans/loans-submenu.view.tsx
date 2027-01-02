// src/features/hr/components/employee-submenus/loans/loans-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { LoanItem } from "@/features/hr/components/employee-submenus/loans/loan-item";
import { LoansOverview } from "@/features/hr/components/employee-submenus/loans/loans-overview";
import {
  LOAN_COLUMNS,
  LOAN_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/loans/loans.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { LoansSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const LoansSubmenuView = (props: LoansSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-loan-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const recentLoans = [...items]
    .sort((a, b) => {
      const aActive = a.status === "active" ? 0 : 1;
      const bActive = b.status === "active" ? 0 : 1;
      return aActive - bActive;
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
            title={"Tambah Kas Bon / Pinjaman"}
            fields={LOAN_FORM_FIELDS}
            isSubmitting={mutations.addLoan.isPending}
            onSubmitValues={async (v) => {
              await mutations.addLoan.mutateAsync({
                title: String(v.title),
                principalLabel: String(v.principalLabel),
                monthlyLabel: String(v.monthlyLabel),
                totalInstallments: Number(v.totalInstallments),
                remainingLabel: String(v.principalLabel),
              });
              toast.success("Kas bon baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Kas Bon"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-loan-history-${employee.id}`}
            title={"Riwayat Kas Bon & Pinjaman"}
            subtitle={employee.name}
            data={items}
            columns={LOAN_COLUMNS}
            searchPlaceholder={"Cari keterangan pinjaman..."}
            searchAccessor={(row) => `${row.title} ${row.principalLabel}`}
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Pinjaman"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <Box p={4} w={"full"}>
        <LoansOverview items={items} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Pinjaman & Potongan Aktif"}>
        <VStack gap={2} w={"full"}>
          {recentLoans.map((loan) => (
            <LoanItem
              key={loan.id}
              loan={loan}
              isSubmitting={mutations.payLoanInstallment.isPending}
              onPayInstallment={async () => {
                await mutations.payLoanInstallment.mutateAsync(loan.id);
                toast.success("1 cicilan berhasil dicatat.");
              }}
            />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
