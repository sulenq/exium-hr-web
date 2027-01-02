// src/features/hr/components/employee-submenus/overtime/overtime-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuListItem,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  EmployeeOvertimeItem,
  OvertimeSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PlusIcon } from "@phosphor-icons/react";

const OVERTIME_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "dateLabel", label: "Tanggal Lembur", type: "text" },
  {
    name: "timeRange",
    label: "Rentang Jam",
    type: "text",
    placeholder: "17:00 – 20:00",
  },
  { name: "hours", label: "Durasi (Jam)", type: "number", min: 1, max: 12 },
  { name: "reason", label: "Kegiatan", type: "textarea" },
];

const OVERTIME_COLUMNS: DataViewTableColumn<EmployeeOvertimeItem>[] = [
  {
    key: "splNumber",
    th: "No. SPL",
    accessor: "splNumber",
    width: "160px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.splNumber}
      </P>
    ),
  },
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "dateLabel",
    sortable: true,
    width: "130px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "timeRange",
    th: "Jam",
    accessor: "timeRange",
    width: "130px",
  },
  {
    key: "hours",
    th: "Durasi",
    accessor: "hours",
    align: "end",
    width: "90px",
    cell: (row) => `${row.hours} jam`,
  },
  {
    key: "estimatedPay",
    th: "Estimasi Upah",
    accessor: "estimatedPay",
    align: "end",
    width: "130px",
  },
  {
    key: "reason",
    th: "Kegiatan",
    accessor: "reason",
    width: "minmax(180px, 1fr)",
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
          ? "Disetujui"
          : row.status === "rejected"
            ? "Ditolak"
            : "Menunggu"}
      </Badge>
    ),
  },
];

export const OvertimeSubmenuView = (props: OvertimeSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const modalKey = `emp-ot-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const capPct = Math.min(
    100,
    Math.round((data.monthlyHours / data.monthlyCapHours) * 100),
  );

  return (
    <SubmenuPanelLayout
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
      <SubmenuSection title={"Batas Jam Lembur Bulanan"}>
        <VStack
          gap={3}
          px={3}
          py={3}
          bg={"bg.subtle"}
          rounded={radii.component}
        >
          <HStack justify={"space-between"} align={"center"}>
            <P
              fontWeight={"semibold"}
            >{`${data.monthlyHours} / ${data.monthlyCapHours} jam`}</P>

            <Badge
              variant={"subtle"}
              colorPalette={capPct > 80 ? "orange" : "blue"}
            >
              {`${capPct}%`}
            </Badge>
          </HStack>

          <Progress.Root
            value={capPct}
            colorPalette={capPct > 80 ? "orange" : "blue"}
          >
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Daftar SPL & Lembur"}>
        <VStack gap={2} w={"full"}>
          {[...data.items]
            .sort((a, b) => {
              const aPending = a.status === "pending" ? 0 : 1;
              const bPending = b.status === "pending" ? 0 : 1;
              return aPending - bPending;
            })
            .slice(0, 4)
            .map((item) => (
              <SubmenuListItem
                key={item.id}
                title={`${item.dateLabel} • ${item.hours} jam`}
                meta={`${item.splNumber} • ${item.timeRange} • ${item.estimatedPay}`}
                description={item.reason}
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
                      ? "Disetujui"
                      : item.status === "rejected"
                        ? "Ditolak"
                        : "Menunggu"}
                  </Badge>
                }
                actions={
                  item.status === "pending" && (
                    <VerificationTrigger
                      modalKey={`emp-ot-verify-${employee.id}-${item.id}`}
                      title={"Verifikasi SPL Lembur"}
                      approveLabel={"Setujui"}
                      description={`${item.dateLabel} • ${item.hours} jam`}
                      isSubmitting={mutations.decideOvertime.isPending}
                      onConfirm={async (decision) => {
                        await mutations.decideOvertime.mutateAsync({
                          itemId: item.id,
                          decision,
                        });
                      }}
                    />
                  )
                }
              />
            ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
