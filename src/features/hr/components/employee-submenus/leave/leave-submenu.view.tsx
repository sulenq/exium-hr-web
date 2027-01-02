// src/features/hr/components/employee-submenus/leave/leave-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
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
  EmployeeLeaveItem,
  LeaveSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PlusIcon } from "@phosphor-icons/react";

const LEAVE_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "type",
    label: "Jenis Cuti / Izin",
    type: "select",
    defaultValue: "Cuti Tahunan",
    options: [
      { value: "Cuti Tahunan", label: "Cuti Tahunan" },
      { value: "Izin Sakit", label: "Izin Sakit" },
      { value: "Cuti Khusus", label: "Cuti Khusus" },
    ],
  },
  { name: "dateRange", label: "Tanggal / Rentang", type: "text" },
  { name: "days", label: "Durasi (Hari)", type: "number", min: 1, max: 30 },
  { name: "reason", label: "Alasan", type: "textarea" },
];

const LEAVE_COLUMNS: DataViewTableColumn<EmployeeLeaveItem>[] = [
  {
    key: "type",
    th: "Jenis Cuti",
    accessor: "type",
    sortable: true,
    width: "150px",
    cell: (row) => <P fontWeight={"medium"}>{row.type}</P>,
  },
  {
    key: "dateRange",
    th: "Rentang Tanggal",
    accessor: "dateRange",
    width: "170px",
  },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    align: "end",
    width: "100px",
    cell: (row) => `${row.days} hr`,
  },
  {
    key: "reason",
    th: "Alasan",
    accessor: "reason",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "130px",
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

export const LeaveSubmenuView = (props: LeaveSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const modalKey = `emp-leave-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const available = data.totalQuota + data.carriedOver;
  const remaining = available - data.usedDays;

  return (
    <SubmenuPanelLayout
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
      <SubmenuSection title={`Saldo Cuti ${data.year}`}>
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
            >{`Sisa ${remaining} dari ${available} hari`}</P>

            <Badge
              variant={"subtle"}
              colorPalette={remaining <= 2 ? "orange" : "green"}
            >
              {`Terpakai ${data.usedDays} hr`}
            </Badge>
          </HStack>

          <SegmentedProgress
            value={data.usedDays}
            max={available}
            colorPalette={remaining <= 2 ? "orange" : "green"}
          />

          <P fontSize={"sm"} color={"fg.subtle"}>
            {`Kuota tahunan ${data.totalQuota} hari • Carry over ${data.carriedOver} hari`}
          </P>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Riwayat Pengajuan Cuti"}>
        <VStack gap={2} w={"full"}>
          {[...data.requests]
            .sort((a, b) => {
              const aPending = a.status === "pending" ? 0 : 1;
              const bPending = b.status === "pending" ? 0 : 1;
              return aPending - bPending;
            })
            .slice(0, 4)
            .map((req) => (
              <SubmenuListItem
                key={req.id}
                title={`${req.type} • ${req.days} hari`}
                meta={`${req.dateRange} • ${req.reason}`}
                right={
                  <Badge
                    variant={"subtle"}
                    colorPalette={
                      req.status === "approved"
                        ? "green"
                        : req.status === "rejected"
                          ? "red"
                          : "orange"
                    }
                  >
                    {req.status === "approved"
                      ? "Disetujui"
                      : req.status === "rejected"
                        ? "Ditolak"
                        : "Menunggu"}
                  </Badge>
                }
                actions={
                  req.status === "pending" && (
                    <VerificationTrigger
                      modalKey={`emp-leave-verify-${employee.id}-${req.id}`}
                      title={"Verifikasi Pengajuan Cuti"}
                      approveLabel={"Setujui"}
                      description={`${req.type} • ${req.dateRange} (${req.days} hari)`}
                      isSubmitting={mutations.decideLeaveRequest.isPending}
                      onConfirm={async (decision) => {
                        await mutations.decideLeaveRequest.mutateAsync({
                          requestId: req.id,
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
