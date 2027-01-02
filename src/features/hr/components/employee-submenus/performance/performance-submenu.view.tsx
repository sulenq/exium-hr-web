// src/features/hr/components/employee-submenus/performance/performance-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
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
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  EmployeePerformanceItem,
  PerformanceSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import {
  MedalIcon,
  PlusIcon,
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

function getPerformanceMeta(kind: EmployeePerformanceItem["kind"]) {
  if (kind === "warning") {
    return { label: "SP / Teguran", colorPalette: "red", icon: WarningIcon };
  }
  if (kind === "appreciation") {
    return { label: "Apresiasi", colorPalette: "green", icon: MedalIcon };
  }
  return { label: "Evaluasi", colorPalette: "blue", icon: TrendUpIcon };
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
