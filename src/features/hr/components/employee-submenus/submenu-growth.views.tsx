// src/features/hr/components/employee-submenus/submenu-growth.views.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { ProgressCircle } from "@/design-system/components/feedback/progress/progress";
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
  CareerSubmenuViewProps,
  EmployeeCareerItem,
  EmployeeLicenseItem,
  EmployeePerformanceItem,
  LicensesSubmenuViewProps,
  PerformanceSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import {
  ArrowsLeftRightIcon,
  BriefcaseIcon,
  MedalIcon,
  PlusIcon,
  TrashIcon,
  TrendUpIcon,
  WarningIcon,
} from "@phosphor-icons/react";

const PERFORMANCE_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "kind",
    label: "Jenis Catatan",
    type: "select",
    defaultValue: "review",
    options: [
      { value: "review", label: "Evaluasi KPI" },
      { value: "appreciation", label: "Apresiasi / Penghargaan" },
      { value: "warning", label: "Teguran / Surat Peringatan (SP)" },
    ],
  },
  {
    name: "period",
    label: "Periode / Tanggal",
    type: "text",
    placeholder: "Q1 2027",
  },
  {
    name: "score",
    label: "Skor KPI (0–100)",
    type: "number",
    min: 0,
    max: 100,
    defaultValue: 85,
  },
  {
    name: "grade",
    label: "Predikat / Grade",
    type: "select",
    defaultValue: "B+",
    options: [
      { value: "A", label: "A — Sangat Baik" },
      { value: "A-", label: "A-" },
      { value: "B+", label: "B+ — Baik" },
      { value: "B", label: "B" },
      { value: "C", label: "C — Perlu Pembinaan" },
      { value: "SP1", label: "SP 1" },
      { value: "SP2", label: "SP 2" },
    ],
  },
  { name: "evaluator", label: "Penilai / Pemberi Catatan", type: "text" },
  { name: "note", label: "Catatan Evaluasi", type: "textarea" },
];

const CAREER_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "kind",
    label: "Jenis Perubahan Karir",
    type: "select",
    defaultValue: "promotion",
    options: [
      { value: "promotion", label: "Promosi" },
      { value: "permanent", label: "Pengangkatan Tetap (PKWTT)" },
      { value: "transfer", label: "Mutasi / Rotasi Unit" },
      { value: "onboarding", label: "Bergabung (Onboarding)" },
    ],
  },
  { name: "title", label: "Judul / Jabatan Baru", type: "text" },
  { name: "effectiveDate", label: "Tanggal Efektif", type: "text" },
  { name: "unitLabel", label: "Unit / Cabang / Site", type: "text" },
  { name: "skNumber", label: "Nomor SK", type: "text" },
];

const LICENSE_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Sertifikasi / Lisensi", type: "text" },
  { name: "issuer", label: "Lembaga Penerbit", type: "text" },
  { name: "licenseNumber", label: "Nomor Sertifikat / STR", type: "text" },
  {
    name: "expiryLabel",
    label: "Berlaku Sampai",
    type: "text",
    placeholder: "Des 2028",
  },
];

function getPerformanceMeta(kind: EmployeePerformanceItem["kind"]) {
  if (kind === "warning") {
    return { label: "SP / Teguran", colorPalette: "red", icon: WarningIcon };
  }
  if (kind === "appreciation") {
    return { label: "Apresiasi", colorPalette: "green", icon: MedalIcon };
  }
  return { label: "Evaluasi", colorPalette: "blue", icon: TrendUpIcon };
}

function getCareerIcon(kind: EmployeeCareerItem["kind"]) {
  if (kind === "promotion") return TrendUpIcon;
  if (kind === "transfer") return ArrowsLeftRightIcon;
  if (kind === "permanent") return MedalIcon;
  return BriefcaseIcon;
}

function getCareerColor(kind: EmployeeCareerItem["kind"]) {
  if (kind === "promotion") return "green";
  if (kind === "transfer") return "teal";
  if (kind === "permanent") return "blue";
  return "neutral";
}

const PERFORMANCE_COLUMNS: DataViewTableColumn<EmployeePerformanceItem>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "140px",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  {
    key: "kind",
    th: "Jenis",
    accessor: "kind",
    width: "140px",
    cell: (row) => {
      const meta = getPerformanceMeta(row.kind);
      return (
        <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
          {meta.label}
        </Badge>
      );
    },
  },
  {
    key: "score",
    th: "Skor",
    accessor: "score",
    sortable: true,
    align: "end",
    width: "110px",
    cell: (row) => `${row.score} (${row.grade})`,
  },
  {
    key: "evaluator",
    th: "Penilai",
    accessor: "evaluator",
    width: "180px",
  },
  {
    key: "note",
    th: "Catatan",
    accessor: "note",
    width: "minmax(220px, 1fr)",
  },
];

const CAREER_COLUMNS: DataViewTableColumn<EmployeeCareerItem>[] = [
  {
    key: "effectiveDate",
    th: "Tanggal Efektif",
    accessor: "effectiveDate",
    sortable: true,
    width: "150px",
  },
  {
    key: "title",
    th: "Jabatan / Perubahan",
    accessor: "title",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "unitLabel",
    th: "Unit / Lokasi",
    accessor: "unitLabel",
    width: "180px",
  },
  {
    key: "skNumber",
    th: "Nomor SK",
    accessor: "skNumber",
    width: "180px",
    cell: (row) => (
      <HStack gap={2} align={"center"}>
        <P fontSize={"sm"} fontFamily={"mono"}>
          {row.skNumber}
        </P>

        <ClipboardButton
          value={row.skNumber}
          aria-label={`Salin nomor SK ${row.skNumber}`}
        />
      </HStack>
    ),
  },
];

const LICENSE_COLUMNS: DataViewTableColumn<EmployeeLicenseItem>[] = [
  {
    key: "name",
    th: "Sertifikasi / Lisensi",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "issuer",
    th: "Penerbit",
    accessor: "issuer",
    width: "180px",
  },
  {
    key: "licenseNumber",
    th: "Nomor Sertifikat",
    accessor: "licenseNumber",
    width: "180px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.licenseNumber}
      </P>
    ),
  },
  {
    key: "expiryLabel",
    th: "Berlaku s/d",
    accessor: "expiryLabel",
    width: "130px",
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
          row.status === "active"
            ? "green"
            : row.status === "expiring_soon"
              ? "orange"
              : "red"
        }
      >
        {row.status === "active"
          ? "Aktif"
          : row.status === "expiring_soon"
            ? "Segera Habis"
            : "Expired"}
      </Badge>
    ),
  },
];

export const PerformanceSubmenuView = (props: PerformanceSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const modalKey = `emp-perf-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const scoreColor =
    data.latestScore >= 85
      ? "green"
      : data.latestScore >= 70
        ? "blue"
        : "orange";

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Catat Evaluasi / Pembinaan"}
            fields={PERFORMANCE_FORM_FIELDS}
            isSubmitting={mutations.addPerformanceNote.isPending}
            onSubmitValues={async (v) => {
              await mutations.addPerformanceNote.mutateAsync({
                kind: String(v.kind) as EmployeePerformanceItem["kind"],
                period: String(v.period),
                score: Number(v.score),
                grade: String(v.grade),
                evaluator: String(v.evaluator),
                note: String(v.note),
              });
              toast.success("Catatan kinerja berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Catat Evaluasi"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-perf-history-${employee.id}`}
            title={"Riwayat Evaluasi & Disiplin"}
            subtitle={employee.name}
            data={data.items}
            columns={PERFORMANCE_COLUMNS}
            searchPlaceholder={"Cari periode, penilai, catatan..."}
            searchAccessor={(row) =>
              `${row.period} ${row.evaluator} ${row.grade} ${row.note}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Evaluasi"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Ringkasan KPI Terbaru"}>
        <VStack gap={2} w={"full"}>
          {data.activeWarningCount > 0 && (
            <Alert.Root status={"error"}>
              <Alert.Indicator />

              <Alert.Content>
                <Alert.Title>{`${data.activeWarningCount} Surat Peringatan Aktif`}</Alert.Title>

                <Alert.Description>
                  {
                    "Perlu pemantauan pembinaan sebelum evaluasi periode berikutnya."
                  }
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}

          <HStack
            gap={4}
            px={3}
            py={3}
            align={"center"}
            bg={"bg.subtle"}
            rounded={radii.component}
          >
            <ProgressCircle.Root
              value={data.latestScore}
              size={"lg"}
              colorPalette={scoreColor}
            >
              <ProgressCircle.Circle>
                <ProgressCircle.Track />

                <ProgressCircle.Range />
              </ProgressCircle.Circle>

              <ProgressCircle.ValueText />
            </ProgressCircle.Root>

            <VStack flex={1} minW={0} gap={1}>
              <HStack gap={2} align={"center"} flexWrap={"wrap"}>
                <P fontWeight={"semibold"}>{`Predikat ${data.latestGrade}`}</P>

                <Badge
                  variant={"subtle"}
                  colorPalette={data.activeWarningCount > 0 ? "red" : "green"}
                >
                  {data.activeWarningCount > 0
                    ? `${data.activeWarningCount} SP Aktif`
                    : "Bebas SP"}
                </Badge>
              </HStack>

              <P fontSize={"sm"} color={"fg.subtle"}>
                {"Skor kumulatif dari evaluasi kinerja terakhir."}
              </P>
            </VStack>
          </HStack>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Riwayat Evaluasi & Disiplin"}>
        <VStack px={3} py={3} w={"full"}>
          <Timeline.Root>
            {data.items.slice(0, 4).map((item) => {
              const meta = getPerformanceMeta(item.kind);
              return (
                <Timeline.Item key={item.id}>
                  <Timeline.Connector>
                    <Timeline.Separator />

                    <Timeline.Indicator
                      bg={`${meta.colorPalette}.subtle`}
                      color={`${meta.colorPalette}.fg`}
                    >
                      <AppIcon icon={meta.icon} />
                    </Timeline.Indicator>
                  </Timeline.Connector>

                  <Timeline.Content pb={4}>
                    <HStack
                      justify={"space-between"}
                      align={"center"}
                      gap={2}
                      flexWrap={"wrap"}
                    >
                      <Timeline.Title>{item.period}</Timeline.Title>

                      <HStack gap={1} flexShrink={0}>
                        <Badge
                          variant={"subtle"}
                          colorPalette={meta.colorPalette}
                        >
                          {meta.label}
                        </Badge>

                        <Badge variant={"subtle"} colorPalette={"neutral"}>
                          {`${item.score} (${item.grade})`}
                        </Badge>
                      </HStack>
                    </HStack>

                    <Timeline.Description>
                      {`Penilai: ${item.evaluator}`}
                    </Timeline.Description>

                    <P fontSize={"sm"} color={"fg.muted"} mt={1}>
                      {item.note}
                    </P>
                  </Timeline.Content>
                </Timeline.Item>
              );
            })}
          </Timeline.Root>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const CareerSubmenuView = (props: CareerSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-career-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Tambah Riwayat Karir / Mutasi"}
            fields={CAREER_FORM_FIELDS}
            isSubmitting={mutations.addCareerMilestone.isPending}
            onSubmitValues={async (v) => {
              await mutations.addCareerMilestone.mutateAsync({
                kind: String(v.kind) as EmployeeCareerItem["kind"],
                title: String(v.title),
                effectiveDate: String(v.effectiveDate),
                unitLabel: String(v.unitLabel),
                skNumber: String(v.skNumber),
              });
              toast.success("Riwayat karir berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Riwayat"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-career-history-${employee.id}`}
            title={"Jejak Karir & SK"}
            subtitle={employee.name}
            data={items}
            columns={CAREER_COLUMNS}
            searchPlaceholder={"Cari jabatan, unit, nomor SK..."}
            searchAccessor={(row) =>
              `${row.title} ${row.unitLabel} ${row.skNumber} ${row.effectiveDate}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Riwayat Karir"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Jejak Karir & SK"}>
        <VStack px={3} py={3} w={"full"}>
          <Timeline.Root>
            {items.slice(0, 5).map((item) => {
              const color = getCareerColor(item.kind);
              return (
                <Timeline.Item key={item.id}>
                  <Timeline.Connector>
                    <Timeline.Separator />

                    <Timeline.Indicator
                      bg={`${color}.subtle`}
                      color={`${color}.fg`}
                    >
                      <AppIcon icon={getCareerIcon(item.kind)} />
                    </Timeline.Indicator>
                  </Timeline.Connector>

                  <Timeline.Content pb={4}>
                    <Timeline.Title>{item.title}</Timeline.Title>

                    <Timeline.Description>
                      {`${item.effectiveDate} • ${item.unitLabel}`}
                    </Timeline.Description>

                    <HStack gap={2} align={"center"} mt={1}>
                      <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
                        {item.skNumber}
                      </P>

                      <ClipboardButton
                        value={item.skNumber}
                        aria-label={`Salin nomor SK ${item.skNumber}`}
                      />
                    </HStack>
                  </Timeline.Content>
                </Timeline.Item>
              );
            })}
          </Timeline.Root>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const LicensesSubmenuView = (props: LicensesSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-license-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const alertItems = items.filter(
    (item) => item.status === "expiring_soon" || item.status === "expired",
  );

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Tambah Sertifikasi / Lisensi"}
            fields={LICENSE_FORM_FIELDS}
            isSubmitting={mutations.addLicense.isPending}
            onSubmitValues={async (v) => {
              await mutations.addLicense.mutateAsync({
                name: String(v.name),
                issuer: String(v.issuer),
                licenseNumber: String(v.licenseNumber),
                expiryLabel: String(v.expiryLabel),
              });
              toast.success("Sertifikasi berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Lisensi"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-license-history-${employee.id}`}
            title={"Daftar Sertifikasi & Lisensi"}
            subtitle={employee.name}
            data={items}
            columns={LICENSE_COLUMNS}
            searchPlaceholder={"Cari sertifikat, penerbit, nomor..."}
            searchAccessor={(row) =>
              `${row.name} ${row.issuer} ${row.licenseNumber}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Lisensi"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Daftar Sertifikasi & Lisensi"}>
        <VStack gap={2} w={"full"}>
          {!isEmptyArray(alertItems) && (
            <Alert.Root status={"warning"}>
              <Alert.Indicator />

              <Alert.Content>
                <Alert.Title>{`${alertItems.length} Sertifikat Perlu Pembaruan`}</Alert.Title>

                <Alert.Description>
                  {"Segera jadwalkan perpanjangan sebelum masa berlaku habis."}
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}

          <VStack gap={2} w={"full"}>
            {items.slice(0, 5).map((item) => (
              <SubmenuListItem
                key={item.id}
                title={item.name}
                meta={`${item.issuer} • Berlaku s/d ${item.expiryLabel}`}
                right={
                  <Badge
                    variant={"subtle"}
                    colorPalette={
                      item.status === "active"
                        ? "green"
                        : item.status === "expiring_soon"
                          ? "orange"
                          : "red"
                    }
                  >
                    {item.status === "active"
                      ? "Aktif"
                      : item.status === "expiring_soon"
                        ? "Segera Habis"
                        : "Expired"}
                  </Badge>
                }
                actions={
                  <HStack justify={"space-between"} align={"center"} gap={2}>
                    <HStack gap={2} align={"center"} minW={0}>
                      <P
                        fontSize={"sm"}
                        fontFamily={"mono"}
                        color={"fg.muted"}
                        lineClamp={1}
                      >
                        {item.licenseNumber}
                      </P>

                      <ClipboardButton
                        value={item.licenseNumber}
                        aria-label={`Salin nomor ${item.name}`}
                      />
                    </HStack>

                    <IconButton
                      variant={"ghost"}
                      colorPalette={"red"}
                      aria-label={`Hapus ${item.name}`}
                      loading={mutations.deleteLicense.isPending}
                      onClick={async () => {
                        await mutations.deleteLicense.mutateAsync(item.id);
                        toast.info(`${item.name} dihapus.`);
                      }}
                    >
                      <AppIcon icon={TrashIcon} />
                    </IconButton>
                  </HStack>
                }
              />
            ))}
          </VStack>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
