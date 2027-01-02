// src/features/hr/components/employee-submenus/career/career-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  CareerSubmenuViewProps,
  EmployeeCareerItem,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import {
  ArrowsLeftRightIcon,
  BriefcaseIcon,
  MedalIcon,
  PlusIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";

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
