// src/features/hr/components/employee-submenus/submenu-work.views.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  SubmenuMetricTile,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  AttendanceSubmenuViewProps,
  EmploymentSubmenuViewProps,
  LeaveSubmenuViewProps,
  OvertimeSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import {
  ArrowsLeftRightIcon,
  CheckIcon,
  PlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { Fragment } from "react";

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
      {data.contractAlert && (
        <VStack px={4} w={"full"}>
          <Alert.Root status={"warning"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{"Kontrak Segera Berakhir"}</Alert.Title>

              <Alert.Description>{data.contractAlert}</Alert.Description>
            </Alert.Content>
          </Alert.Root>
        </VStack>
      )}

      <SimpleGrid columns={2} gap={2} px={4} w={"full"}>
        <SubmenuMetricTile
          label={"Status Kerja"}
          value={data.statusCode}
          colorPalette={"green"}
        />

        <SubmenuMetricTile label={"Masa Kerja"} value={data.tenureLabel} />
      </SimpleGrid>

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

  // Hooks
  const navigate = useNavigate();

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
        <Button
          variant={"outline"}
          w={"full"}
          onClick={() => {
            void navigate({ to: "/hr/attendance/corrections" });
          }}
        >
          <AppIcon icon={PlusIcon} />
          {"Ajukan Koreksi / Anulir Presensi"}
        </Button>
      }
    >
      <SubmenuSection title={"Tingkat Kehadiran Bulan Ini"}>
        <VStack gap={3} px={4} py={3}>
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
      </SubmenuSection>

      <SimpleGrid columns={3} gap={2} px={4} w={"full"}>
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

      <SubmenuSection title={"Riwayat Kehadiran Terbaru"}>
        {data.logs.map((log, idx) => (
          <Fragment key={log.id}>
            {idx > 0 && <Separator />}

            <HStack
              justify={"space-between"}
              align={"center"}
              gap={3}
              px={4}
              py={3}
            >
              <VStack flex={1} minW={0} gap={1}>
                <P fontWeight={"medium"}>{log.dateLabel}</P>

                <P fontSize={"sm"} color={"fg.subtle"}>
                  {log.status === "off"
                    ? "Hari libur terjadwal"
                    : `${log.shift} • ${log.clockIn} – ${log.clockOut}`}
                </P>
              </VStack>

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
            </HStack>
          </Fragment>
        ))}
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const LeaveSubmenuView = (props: LeaveSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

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
      }
    >
      <SubmenuSection title={`Saldo Cuti ${data.year}`}>
        <VStack gap={3} px={4} py={3}>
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
        {data.requests.map((req, idx) => (
          <Fragment key={req.id}>
            {idx > 0 && <Separator />}

            <VStack gap={3} px={4} py={3}>
              <HStack justify={"space-between"} align={"start"} gap={2}>
                <VStack flex={1} minW={0} gap={1}>
                  <P
                    fontWeight={"medium"}
                  >{`${req.type} • ${req.days} hari`}</P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`${req.dateRange} • ${req.reason}`}
                  </P>
                </VStack>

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
              </HStack>

              {req.status === "pending" && (
                <HStack gap={2}>
                  <Button
                    variant={"outline"}
                    colorPalette={"green"}
                    loading={mutations.decideLeaveRequest.isPending}
                    onClick={async () => {
                      await mutations.decideLeaveRequest.mutateAsync({
                        requestId: req.id,
                        status: "approved",
                      });
                      toast.success("Pengajuan cuti disetujui.");
                    }}
                  >
                    <AppIcon icon={CheckIcon} />
                    {"Setujui"}
                  </Button>

                  <Button
                    variant={"outline"}
                    colorPalette={"red"}
                    loading={mutations.decideLeaveRequest.isPending}
                    onClick={async () => {
                      await mutations.decideLeaveRequest.mutateAsync({
                        requestId: req.id,
                        status: "rejected",
                      });
                      toast.info("Pengajuan cuti ditolak.");
                    }}
                  >
                    <AppIcon icon={XIcon} />
                    {"Tolak"}
                  </Button>
                </HStack>
              )}
            </VStack>
          </Fragment>
        ))}
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const OvertimeSubmenuView = (props: OvertimeSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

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
      }
    >
      <SubmenuSection title={"Batas Jam Lembur Bulanan"}>
        <VStack gap={3} px={4} py={3}>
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
        {data.items.map((item, idx) => (
          <Fragment key={item.id}>
            {idx > 0 && <Separator />}

            <VStack gap={3} px={4} py={3}>
              <HStack justify={"space-between"} align={"start"} gap={2}>
                <VStack flex={1} minW={0} gap={1}>
                  <P
                    fontWeight={"medium"}
                  >{`${item.dateLabel} • ${item.hours} jam`}</P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`${item.splNumber} • ${item.timeRange} • ${item.estimatedPay}`}
                  </P>

                  <P fontSize={"sm"} color={"fg.muted"}>
                    {item.reason}
                  </P>
                </VStack>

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
              </HStack>

              {item.status === "pending" && (
                <HStack gap={2}>
                  <Button
                    variant={"outline"}
                    colorPalette={"green"}
                    loading={mutations.decideOvertime.isPending}
                    onClick={async () => {
                      await mutations.decideOvertime.mutateAsync({
                        itemId: item.id,
                        status: "approved",
                      });
                      toast.success("SPL lembur disetujui.");
                    }}
                  >
                    <AppIcon icon={CheckIcon} />
                    {"Setujui"}
                  </Button>

                  <Button
                    variant={"outline"}
                    colorPalette={"red"}
                    loading={mutations.decideOvertime.isPending}
                    onClick={async () => {
                      await mutations.decideOvertime.mutateAsync({
                        itemId: item.id,
                        status: "rejected",
                      });
                      toast.info("SPL lembur ditolak.");
                    }}
                  >
                    <AppIcon icon={XIcon} />
                    {"Tolak"}
                  </Button>
                </HStack>
              )}
            </VStack>
          </Fragment>
        ))}
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
