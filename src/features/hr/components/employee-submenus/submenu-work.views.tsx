// src/features/hr/components/employee-submenus/submenu-work.views.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { CreateAttendanceCorrectionTrigger } from "@/features/hr/components/attendance/create-attendance-correction.trigger";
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
  AttendanceSubmenuViewProps,
  EmployeeAttendanceDay,
  EmployeeLeaveItem,
  EmployeeOvertimeItem,
  EmploymentSubmenuViewProps,
  LeaveSubmenuViewProps,
  OvertimeSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import {
  ArrowsLeftRightIcon,
  PlusIcon,
  SealCheckIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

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

const ATTENDANCE_COLUMNS: DataViewTableColumn<EmployeeAttendanceDay>[] = [
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "dateLabel",
    sortable: true,
    width: "160px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "shift",
    th: "Shift",
    accessor: "shift",
    width: "140px",
  },
  {
    key: "clockIn",
    th: "Masuk",
    accessor: "clockIn",
    width: "100px",
  },
  {
    key: "clockOut",
    th: "Pulang",
    accessor: "clockOut",
    width: "100px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "statusLabel",
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={
          row.status === "present"
            ? "green"
            : row.status === "late"
              ? "orange"
              : row.status === "absent"
                ? "red"
                : "neutral"
        }
      >
        {row.statusLabel}
      </Badge>
    ),
  },
  {
    key: "note",
    th: "Catatan",
    accessor: "note",
    width: "minmax(180px, 1fr)",
  },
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

export const EmploymentSubmenuView = (props: EmploymentSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const navigate = useNavigate();

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <Button
          variant={"outline"}
          w={"full"}
          onClick={() => {
            void navigate({ to: "/hr/employees/transfers" });
          }}
        >
          <AppIcon icon={ArrowsLeftRightIcon} />
          {"Buat Pengajuan Mutasi / Rotasi"}
        </Button>
      }
    >
      <VStack gap={2} px={4} w={"full"}>
        {data.contractAlert && (
          <Alert.Root status={"warning"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{"Kontrak Segera Berakhir"}</Alert.Title>

              <Alert.Description>{data.contractAlert}</Alert.Description>
            </Alert.Content>
          </Alert.Root>
        )}

        <SimpleGrid columns={2} gap={2} w={"full"}>
          <SubmenuMetricTile
            label={"Status Kerja"}
            value={data.statusCode}
            colorPalette={"green"}
          />

          <SubmenuMetricTile label={"Masa Kerja"} value={data.tenureLabel} />
        </SimpleGrid>
      </VStack>

      <DetailSectionCard
        title={"Penempatan Aktif"}
        badge={
          <Badge variant={"subtle"} colorPalette={"green"}>
            {"Aktif"}
          </Badge>
        }
        fields={[
          { label: "Tanggal Bergabung", value: data.joinDate },
          {
            label: "Berakhir Kontrak",
            value: data.contractEndDate ?? "Permanen (PKWTT)",
          },
          {
            label: "Jabatan & Grade",
            value: `${data.position} • ${data.grade}`,
          },
          { label: "Divisi / Unit", value: data.department },
          {
            label: "Cabang / Site",
            value: `${data.branch} • ${data.clientSite}`,
          },
          { label: "Atasan Langsung", value: data.supervisorName },
          {
            label: "Nomor SK",
            value: data.skNumber,
            mono: true,
            copyable: true,
          },
        ]}
      />

      <DetailSectionCard
        title={"Kebijakan Kerja & Payroll"}
        fields={[
          { label: "Pola Jadwal", value: data.scheduleType },
          { label: "Kebijakan Lembur", value: data.overtimePolicy },
          { label: "Struktur Gaji", value: data.payrollStructure },
          { label: "Siklus Penggajian", value: data.payrollSchedule },
          { label: "Status PTKP", value: data.ptkpCode },
        ]}
      />
    </SubmenuPanelLayout>
  );
};

export const AttendanceSubmenuView = (props: AttendanceSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Derived Values
  const rate =
    data.workDays > 0
      ? Math.round((data.presentDays / data.workDays) * 100)
      : 0;

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <CreateAttendanceCorrectionTrigger
            modalKey={`emp-att-corr-create-${employee.id}`}
            defaultEmployeeId={employee.id}
            defaultEmployeeName={employee.name}
            lockEmployee={true}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Buat Koreksi / Anulir"}
            </Button>
          </CreateAttendanceCorrectionTrigger>

          <SubmenuHistoryModal
            modalKey={`emp-att-history-${employee.id}`}
            title={"Riwayat Kehadiran"}
            subtitle={employee.name}
            data={data.logs}
            columns={ATTENDANCE_COLUMNS}
            searchPlaceholder={"Cari tanggal, shift, status..."}
            searchAccessor={(row) =>
              `${row.dateLabel} ${row.shift} ${row.statusLabel} ${row.note ?? ""}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Presensi"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Tingkat Kehadiran Bulan Ini"}>
        <VStack gap={2} w={"full"}>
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
              >{`${data.presentDays} / ${data.workDays} hari hadir`}</P>

              <Badge
                variant={"subtle"}
                colorPalette={rate >= 95 ? "green" : "orange"}
              >
                {`${rate}%`}
              </Badge>
            </HStack>

            <Progress.Root
              value={rate}
              colorPalette={rate >= 95 ? "green" : "orange"}
            >
              <Progress.Track>
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </VStack>

          <SimpleGrid columns={3} gap={2} w={"full"}>
            <SubmenuMetricTile
              label={"Hadir"}
              value={String(data.presentDays)}
              colorPalette={"green"}
            />

            <SubmenuMetricTile
              label={"Terlambat"}
              value={String(data.lateCount)}
              colorPalette={data.lateCount > 0 ? "orange" : undefined}
            />

            <SubmenuMetricTile
              label={"Alpha"}
              value={String(data.absentCount)}
              colorPalette={data.absentCount > 0 ? "red" : undefined}
            />
          </SimpleGrid>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Riwayat Kehadiran Terbaru"}>
        <VStack gap={2} w={"full"}>
          {data.logs.slice(0, 5).map((log) => (
            <SubmenuListItem
              key={log.id}
              title={log.dateLabel}
              meta={
                log.status === "off"
                  ? "Hari libur terjadwal"
                  : `${log.shift} • ${log.clockIn} – ${log.clockOut}`
              }
              right={
                <Badge
                  variant={"subtle"}
                  colorPalette={
                    log.status === "present"
                      ? "green"
                      : log.status === "late"
                        ? "orange"
                        : log.status === "absent"
                          ? "red"
                          : "neutral"
                  }
                >
                  {log.statusLabel}
                </Badge>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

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
  const usedPct =
    available > 0
      ? Math.min(100, Math.round((data.usedDays / available) * 100))
      : 0;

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

          <Progress.Root
            value={usedPct}
            colorPalette={remaining <= 2 ? "orange" : "green"}
          >
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>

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
                    <VerificationActionModal
                      modalKey={`emp-leave-verify-${employee.id}-${req.id}`}
                      title={"Verifikasi Pengajuan Cuti"}
                      approveLabel={"Setujui"}
                      description={`${req.type} • ${req.dateRange} (${req.days} hari)`}
                      isSubmitting={mutations.decideLeaveRequest.isPending}
                      onConfirm={async (decision) => {
                        await mutations.decideLeaveRequest.mutateAsync({
                          requestId: req.id,
                          status:
                            decision === "approve" ? "approved" : "rejected",
                        });
                        if (decision === "approve") {
                          toast.success("Pengajuan cuti disetujui.");
                        } else {
                          toast.info("Pengajuan cuti ditolak.");
                        }
                      }}
                    >
                      <Button variant={"outline"} colorPalette={"green"}>
                        <AppIcon icon={SealCheckIcon} />
                        {"Verifikasi"}
                      </Button>
                    </VerificationActionModal>
                  )
                }
              />
            ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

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
                    <VerificationActionModal
                      modalKey={`emp-ot-verify-${employee.id}-${item.id}`}
                      title={"Verifikasi SPL Lembur"}
                      approveLabel={"Setujui"}
                      description={`${item.dateLabel} • ${item.hours} jam`}
                      isSubmitting={mutations.decideOvertime.isPending}
                      onConfirm={async (decision) => {
                        await mutations.decideOvertime.mutateAsync({
                          itemId: item.id,
                          status:
                            decision === "approve" ? "approved" : "rejected",
                        });
                        if (decision === "approve") {
                          toast.success("SPL lembur disetujui.");
                        } else {
                          toast.info("SPL lembur ditolak.");
                        }
                      }}
                    >
                      <Button variant={"outline"} colorPalette={"green"}>
                        <AppIcon icon={SealCheckIcon} />
                        {"Verifikasi"}
                      </Button>
                    </VerificationActionModal>
                  )
                }
              />
            ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
