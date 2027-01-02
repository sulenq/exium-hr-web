// src/features/hr/components/employee-submenus/reimbursements/reimbursements-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuListItem,
  SubmenuMetricTile,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  EmployeeReimbursementItem,
  ReimbursementsSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PlusIcon } from "@phosphor-icons/react";

const REIMB_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Judul Klaim / SPPD", type: "text" },
  {
    name: "category",
    label: "Kategori",
    type: "select",
    defaultValue: "Medis",
    options: [
      { value: "Medis", label: "Medis" },
      { value: "Operasional", label: "Operasional" },
      { value: "SPPD", label: "Perjalanan Dinas (SPPD)" },
    ],
  },
  { name: "dateLabel", label: "Tanggal", type: "text" },
  {
    name: "amountLabel",
    label: "Nominal (Rp)",
    type: "text",
    placeholder: "Rp 250.000",
  },
  {
    name: "receiptFile",
    label: "Lampiran Kwitansi",
    type: "text",
    placeholder: "kwitansi.jpg",
  },
];

const REIMBURSEMENT_COLUMNS: DataViewTableColumn<EmployeeReimbursementItem>[] =
  [
    {
      key: "dateLabel",
      th: "Tanggal",
      accessor: "dateLabel",
      sortable: true,
      width: "130px",
    },
    {
      key: "title",
      th: "Judul Klaim / SPPD",
      accessor: "title",
      width: "minmax(200px, 1fr)",
      cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
    },
    {
      key: "category",
      th: "Kategori",
      accessor: "category",
      width: "130px",
      cell: (row) => (
        <Badge variant={"subtle"} colorPalette={"neutral"}>
          {row.category}
        </Badge>
      ),
    },
    {
      key: "amountLabel",
      th: "Nominal",
      accessor: "amountLabel",
      align: "end",
      width: "140px",
    },
    {
      key: "receiptFile",
      th: "Lampiran",
      accessor: "receiptFile",
      width: "160px",
    },
    {
      key: "status",
      th: "Status",
      accessor: "status",
      align: "start",
      width: "120px",
      cell: (row) => (
        <Badge
          variant={"subtle"}
          colorPalette={
            row.status === "approved"
              ? "green"
              : row.status === "rejected"
                ? "red"
                : "orange"
          }
        >
          {row.status === "approved"
            ? "Dicairkan"
            : row.status === "rejected"
              ? "Ditolak"
              : "Menunggu"}
        </Badge>
      ),
    },
  ];

export const ReimbursementsSubmenuView = (
  props: ReimbursementsSubmenuViewProps,
) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-reimb-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const pendingCount = items.filter((item) => item.status === "pending").length;

  return (
    <SubmenuPanelLayout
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
      <SubmenuSection title={"Riwayat Klaim & SPPD"}>
        <VStack gap={2} w={"full"}>
          <SimpleGrid columns={2} gap={2} w={"full"}>
            <SubmenuMetricTile
              label={"Total Klaim"}
              value={`${items.length} item`}
            />

            <SubmenuMetricTile
              label={"Menunggu Proses"}
              value={String(pendingCount)}
              colorPalette={pendingCount > 0 ? "orange" : "green"}
            />
          </SimpleGrid>

          <VStack gap={2} w={"full"}>
            {[...items]
              .sort((a, b) => {
                const aPending = a.status === "pending" ? 0 : 1;
                const bPending = b.status === "pending" ? 0 : 1;
                return aPending - bPending;
              })
              .slice(0, 4)
              .map((item) => (
                <SubmenuListItem
                  key={item.id}
                  title={item.title}
                  meta={`${item.category} • ${item.dateLabel}`}
                  description={
                    <P
                      fontWeight={"semibold"}
                      fontVariantNumeric={"tabular-nums"}
                    >
                      {item.amountLabel}
                    </P>
                  }
                  right={
                    <Badge
                      variant={"subtle"}
                      colorPalette={
                        item.status === "approved"
                          ? "green"
                          : item.status === "rejected"
                            ? "red"
                            : "orange"
                      }
                    >
                      {item.status === "approved"
                        ? "Dicairkan"
                        : item.status === "rejected"
                          ? "Ditolak"
                          : "Menunggu"}
                    </Badge>
                  }
                  actions={
                    item.status === "pending" && (
                      <VerificationTrigger
                        modalKey={`emp-reimb-verify-${employee.id}-${item.id}`}
                        title={"Verifikasi Klaim / SPPD"}
                        approveLabel={"Setujui"}
                        description={`${item.title} • ${item.amountLabel}`}
                        isSubmitting={mutations.decideReimbursement.isPending}
                        onConfirm={async (decision) => {
                          await mutations.decideReimbursement.mutateAsync({
                            id: item.id,
                            decision,
                          });
                        }}
                      />
                    )
                  }
                />
              ))}
          </VStack>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
