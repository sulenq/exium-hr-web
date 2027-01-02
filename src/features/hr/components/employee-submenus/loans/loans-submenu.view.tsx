// src/features/hr/components/employee-submenus/loans/loans-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuListItem,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  EmployeeLoanItem,
  LoansSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PlusIcon } from "@phosphor-icons/react";

const LOAN_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Keterangan Pinjaman / Kas Bon", type: "text" },
  {
    name: "principalLabel",
    label: "Total Pinjaman",
    type: "text",
    placeholder: "Rp 2.000.000",
  },
  {
    name: "monthlyLabel",
    label: "Cicilan per Bulan",
    type: "text",
    placeholder: "Rp 500.000",
  },
  {
    name: "totalInstallments",
    label: "Tenor (Bulan)",
    type: "number",
    min: 1,
    max: 36,
  },
];

const LOAN_COLUMNS: DataViewTableColumn<EmployeeLoanItem>[] = [
  {
    key: "title",
    th: "Keterangan",
    accessor: "title",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "principalLabel",
    th: "Total Pinjaman",
    accessor: "principalLabel",
    align: "end",
    width: "150px",
  },
  {
    key: "monthlyLabel",
    th: "Cicilan / Bln",
    accessor: "monthlyLabel",
    align: "end",
    width: "140px",
  },
  {
    key: "progress",
    th: "Tenor",
    width: "120px",
    cell: (row) => `${row.paidInstallments} / ${row.totalInstallments} bln`,
  },
  {
    key: "remainingLabel",
    th: "Sisa",
    accessor: "remainingLabel",
    align: "end",
    width: "140px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.status === "paid" ? "green" : "orange"}
      >
        {row.status === "paid" ? "Lunas" : "Berjalan"}
      </Badge>
    ),
  },
];

export const LoansSubmenuView = (props: LoansSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-loan-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <SubmenuPanelLayout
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
      <SubmenuSection title={"Pinjaman & Potongan Aktif"}>
        <VStack gap={2} w={"full"}>
          {[...items]
            .sort((a, b) => {
              const aActive = a.status === "active" ? 0 : 1;
              const bActive = b.status === "active" ? 0 : 1;
              return aActive - bActive;
            })
            .slice(0, 4)
            .map((loan) => (
              <SubmenuListItem
                key={loan.id}
                title={loan.title}
                meta={`Pokok ${loan.principalLabel} • Cicilan ${loan.monthlyLabel}/bln`}
                right={
                  <Badge
                    variant={"subtle"}
                    colorPalette={loan.status === "paid" ? "green" : "orange"}
                  >
                    {loan.status === "paid" ? "Lunas" : "Berjalan"}
                  </Badge>
                }
                actions={
                  <VStack gap={2} w={"full"}>
                    <SegmentedProgress
                      value={loan.paidInstallments}
                      max={loan.totalInstallments}
                      colorPalette={loan.status === "paid" ? "green" : "orange"}
                    />

                    <HStack justify={"space-between"} align={"center"} gap={2}>
                      <P fontSize={"sm"} color={"fg.subtle"}>
                        {`${loan.paidInstallments} / ${loan.totalInstallments} bulan • Sisa ${loan.remainingLabel}`}
                      </P>

                      {loan.status === "active" && (
                        <Button
                          variant={"outline"}
                          loading={mutations.payLoanInstallment.isPending}
                          onClick={async () => {
                            await mutations.payLoanInstallment.mutateAsync(
                              loan.id,
                            );
                            toast.success("1 cicilan berhasil dicatat.");
                          }}
                        >
                          {"Catat Cicilan"}
                        </Button>
                      )}
                    </HStack>
                  </VStack>
                }
              />
            ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
