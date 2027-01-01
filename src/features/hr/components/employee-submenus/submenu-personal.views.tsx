// src/features/hr/components/employee-submenus/submenu-personal.views.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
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
  ActivitySubmenuViewProps,
  AssetsSubmenuViewProps,
  EducationSubmenuViewProps,
  EmployeeActivityItem,
  EmployeeAssetItem,
  EmployeeFamilyMember,
  FamilySubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import {
  ArrowsClockwiseIcon,
  CheckCircleIcon,
  CurrencyCircleDollarIcon,
  FilesIcon,
  PhoneCallIcon,
  PlusIcon,
  TrashIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

const FAMILY_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Lengkap", type: "text" },
  {
    name: "relation",
    label: "Hubungan Keluarga",
    type: "select",
    defaultValue: "Pasangan",
    options: [
      { value: "Pasangan", label: "Suami / Istri" },
      { value: "Anak", label: "Anak" },
      { value: "Orang Tua", label: "Orang Tua" },
      { value: "Saudara Kandung", label: "Saudara Kandung" },
    ],
  },
  { name: "phone", label: "No. Telepon", type: "text", optional: true },
  { name: "occupation", label: "Pekerjaan", type: "text", optional: true },
  {
    name: "isEmergencyContact",
    label: "Jadikan Kontak Darurat",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "isBpjsCovered",
    label: "Tanggungan BPJS Kesehatan",
    type: "switch",
    defaultValue: true,
  },
];

const EDUCATION_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "level",
    label: "Jenjang",
    type: "select",
    defaultValue: "S1",
    options: [
      { value: "SMA/SMK", label: "SMA / SMK" },
      { value: "D3", label: "D3" },
      { value: "S1", label: "S1 / D4" },
      { value: "S2", label: "S2" },
    ],
  },
  { name: "institution", label: "Institusi / Universitas", type: "text" },
  { name: "major", label: "Jurusan / Program Studi", type: "text" },
  {
    name: "periodLabel",
    label: "Periode",
    type: "text",
    placeholder: "2018 – 2022",
  },
  { name: "gpa", label: "IPK / Nilai", type: "text", optional: true },
  { name: "city", label: "Kota", type: "text", optional: true },
];

const ASSET_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Aset / Perangkat", type: "text" },
  {
    name: "assetCode",
    label: "Kode Aset",
    type: "text",
    placeholder: "AST-LPT-0123",
  },
  { name: "serialNumber", label: "Serial Number", type: "text" },
  { name: "handedOverAt", label: "Tanggal Serah Terima", type: "text" },
  {
    name: "condition",
    label: "Kondisi",
    type: "select",
    defaultValue: "Baik",
    options: [
      { value: "Baik", label: "Baik" },
      { value: "Perlu Servis", label: "Perlu Servis" },
    ],
  },
];

const ACTIVITY_FILTERS: {
  key: "all" | EmployeeActivityItem["category"];
  label: string;
}[] = [
  { key: "all", label: "Semua" },
  { key: "document", label: "Dokumen" },
  { key: "approval", label: "Approval" },
  { key: "payroll", label: "Payroll" },
  { key: "profile", label: "Profil" },
];

function getActivityMeta(category: EmployeeActivityItem["category"]) {
  if (category === "document") {
    return { icon: FilesIcon, color: "orange" };
  }
  if (category === "approval") {
    return { icon: CheckCircleIcon, color: "green" };
  }
  if (category === "payroll") {
    return { icon: CurrencyCircleDollarIcon, color: "blue" };
  }
  return { icon: UserIcon, color: "neutral" };
}

const ACTIVITY_COLUMNS: DataViewTableColumn<EmployeeActivityItem>[] = [
  {
    key: "timestampLabel",
    th: "Waktu",
    accessor: "timestampLabel",
    sortable: true,
    width: "160px",
  },
  {
    key: "category",
    th: "Kategori",
    accessor: "category",
    width: "120px",
    cell: (row) => {
      const meta = getActivityMeta(row.category);
      return (
        <Badge variant={"subtle"} colorPalette={meta.color}>
          {row.category}
        </Badge>
      );
    },
  },
  {
    key: "title",
    th: "Aktivitas",
    accessor: "title",
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "description",
    th: "Detail",
    accessor: "description",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "actor",
    th: "Oleh",
    accessor: "actor",
    width: "160px",
  },
];

const FAMILY_COLUMNS: DataViewTableColumn<EmployeeFamilyMember>[] = [
  {
    key: "name",
    th: "Nama",
    accessor: "name",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "relation",
    th: "Hubungan",
    accessor: "relation",
    width: "130px",
  },
  {
    key: "phone",
    th: "No. Telepon",
    accessor: "phone",
    width: "150px",
  },
  {
    key: "occupation",
    th: "Pekerjaan",
    accessor: "occupation",
    width: "160px",
  },
  {
    key: "isBpjsCovered",
    th: "BPJS",
    accessor: "isBpjsCovered",
    width: "100px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.isBpjsCovered ? "green" : "neutral"}
      >
        {row.isBpjsCovered ? "Ya" : "Tidak"}
      </Badge>
    ),
  },
];

const ASSET_COLUMNS: DataViewTableColumn<EmployeeAssetItem>[] = [
  {
    key: "assetCode",
    th: "Kode Aset",
    accessor: "assetCode",
    width: "140px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.assetCode}
      </P>
    ),
  },
  {
    key: "name",
    th: "Nama Aset",
    accessor: "name",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "serialNumber",
    th: "Serial Number",
    accessor: "serialNumber",
    width: "160px",
  },
  {
    key: "handedOverAt",
    th: "Serah Terima",
    accessor: "handedOverAt",
    width: "130px",
  },
  {
    key: "condition",
    th: "Kondisi",
    accessor: "condition",
    width: "120px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.condition === "Baik" ? "green" : "orange"}
      >
        {row.condition}
      </Badge>
    ),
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
        colorPalette={row.status === "assigned" ? "blue" : "neutral"}
      >
        {row.status === "assigned" ? "Dipegang" : "Kembali"}
      </Badge>
    ),
  },
];

export const FamilySubmenuView = (props: FamilySubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-family-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const emergencyContacts = items.filter((member) => member.isEmergencyContact);

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Tambah Anggota Keluarga"}
            fields={FAMILY_FORM_FIELDS}
            isSubmitting={mutations.addFamilyMember.isPending}
            onSubmitValues={async (v) => {
              await mutations.addFamilyMember.mutateAsync({
                name: String(v.name),
                relation: String(v.relation),
                phone: String(v.phone || ""),
                occupation: String(v.occupation || ""),
                isEmergencyContact: Boolean(v.isEmergencyContact),
                isBpjsCovered: Boolean(v.isBpjsCovered),
              });
              toast.success("Data keluarga berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Keluarga"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-family-history-${employee.id}`}
            title={"Anggota Keluarga & Tanggungan"}
            subtitle={employee.name}
            data={items}
            columns={FAMILY_COLUMNS}
            searchPlaceholder={"Cari nama, hubungan, telepon..."}
            searchAccessor={(row) =>
              `${row.name} ${row.relation} ${row.phone ?? ""} ${row.occupation ?? ""}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Keluarga"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      {!isEmptyArray(emergencyContacts) && (
        <SubmenuSection title={"Kontak Darurat Prioritas"}>
          <VStack gap={2} w={"full"}>
            {emergencyContacts.map((contact) => (
              <SubmenuListItem
                key={`ec-${contact.id}`}
                title={
                  <HStack gap={2} align={"center"}>
                    <P fontWeight={"semibold"}>{contact.name}</P>

                    <Badge variant={"subtle"} colorPalette={"red"}>
                      {contact.relation}
                    </Badge>
                  </HStack>
                }
                meta={
                  contact.phone && (
                    <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
                      {contact.phone}
                    </P>
                  )
                }
                right={
                  contact.phone && (
                    <HStack gap={1} flexShrink={0}>
                      <ClipboardButton
                        value={contact.phone}
                        aria-label={`Salin nomor darurat ${contact.name}`}
                      />

                      <IconButton
                        asChild={true}
                        variant={"outline"}
                        colorPalette={"green"}
                        aria-label={`Hubungi ${contact.name}`}
                      >
                        <a href={`tel:${contact.phone.replace(/\s|-/g, "")}`}>
                          <AppIcon icon={PhoneCallIcon} />
                        </a>
                      </IconButton>
                    </HStack>
                  )
                }
              />
            ))}
          </VStack>
        </SubmenuSection>
      )}

      <SubmenuSection title={"Anggota Keluarga & Tanggungan"}>
        <VStack gap={2} w={"full"}>
          {items.slice(0, 5).map((member) => (
            <SubmenuListItem
              key={member.id}
              title={
                <HStack gap={2} align={"center"} flexWrap={"wrap"}>
                  <P fontWeight={"medium"}>{member.name}</P>

                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {member.relation}
                  </Badge>

                  {member.isBpjsCovered && (
                    <Badge variant={"subtle"} colorPalette={"green"}>
                      {"BPJS"}
                    </Badge>
                  )}
                </HStack>
              }
              meta={
                [member.occupation, member.phone].filter(Boolean).join(" • ") ||
                "Tidak ada catatan tambahan"
              }
              right={
                <IconButton
                  variant={"ghost"}
                  colorPalette={"red"}
                  aria-label={`Hapus ${member.name}`}
                  loading={mutations.deleteFamilyMember.isPending}
                  onClick={async () => {
                    await mutations.deleteFamilyMember.mutateAsync(member.id);
                    toast.info(`${member.name} dihapus.`);
                  }}
                >
                  <AppIcon icon={TrashIcon} />
                </IconButton>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const EducationSubmenuView = (props: EducationSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const modalKey = `emp-edu-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <MasterFormModal
          modalKey={modalKey}
          title={"Tambah Riwayat Pendidikan"}
          fields={EDUCATION_FORM_FIELDS}
          isSubmitting={mutations.addEducation.isPending}
          onSubmitValues={async (v) => {
            await mutations.addEducation.mutateAsync({
              level: String(v.level),
              institution: String(v.institution),
              major: String(v.major),
              periodLabel: String(v.periodLabel),
              gpa: String(v.gpa || ""),
              city: String(v.city || ""),
            });
            toast.success("Riwayat pendidikan berhasil ditambahkan.");
          }}
        >
          <Button primary={true} w={"full"}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Pendidikan"}
          </Button>
        </MasterFormModal>
      }
    >
      <SubmenuSection title={"Riwayat Pendidikan Formal"}>
        <VStack gap={2} w={"full"}>
          {data.items.map((edu) => (
            <SubmenuListItem
              key={edu.id}
              title={edu.institution}
              meta={edu.major}
              description={[
                edu.periodLabel,
                edu.gpa ? `IPK ${edu.gpa}` : undefined,
                edu.city,
              ]
                .filter(Boolean)
                .join(" • ")}
              right={
                <Badge variant={"subtle"} colorPalette={"cyan"}>
                  {edu.level}
                </Badge>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Keahlian & Kompetensi"}>
        <HStack gap={2} px={3} py={3} flexWrap={"wrap"}>
          {data.skills.map((skill) => (
            <Badge key={skill} variant={"subtle"} colorPalette={"blue"}>
              {skill}
            </Badge>
          ))}
        </HStack>
      </SubmenuSection>

      <SubmenuSection title={"Bahasa"}>
        <HStack gap={2} px={3} py={3} flexWrap={"wrap"}>
          {data.languages.map((lang) => (
            <Badge key={lang} variant={"subtle"} colorPalette={"neutral"}>
              {lang}
            </Badge>
          ))}
        </HStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const AssetsSubmenuView = (props: AssetsSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-asset-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Catat Serah Terima Aset"}
            fields={ASSET_FORM_FIELDS}
            isSubmitting={mutations.addAsset.isPending}
            onSubmitValues={async (v) => {
              await mutations.addAsset.mutateAsync({
                name: String(v.name),
                assetCode: String(v.assetCode),
                serialNumber: String(v.serialNumber),
                handedOverAt: String(v.handedOverAt),
                condition: String(v.condition) as "Baik" | "Perlu Servis",
              });
              toast.success("Aset berhasil dicatat.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Catat Aset"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-asset-history-${employee.id}`}
            title={"Inventaris & Aset Karyawan"}
            subtitle={employee.name}
            data={items}
            columns={ASSET_COLUMNS}
            searchPlaceholder={"Cari nama aset, kode, serial number..."}
            searchAccessor={(row) =>
              `${row.name} ${row.assetCode} ${row.serialNumber}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Aset"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Inventaris & Aset Dipegang"}>
        <VStack gap={2} w={"full"}>
          {items.slice(0, 5).map((asset) => (
            <SubmenuListItem
              key={asset.id}
              title={asset.name}
              meta={`SN: ${asset.serialNumber} • Diserahkan ${asset.handedOverAt}`}
              right={
                <HStack gap={1} flexShrink={0}>
                  <Badge
                    variant={"subtle"}
                    colorPalette={
                      asset.condition === "Baik" ? "green" : "orange"
                    }
                  >
                    {asset.condition}
                  </Badge>

                  <Badge
                    variant={"subtle"}
                    colorPalette={
                      asset.status === "assigned" ? "blue" : "neutral"
                    }
                  >
                    {asset.status === "assigned" ? "Dipegang" : "Kembali"}
                  </Badge>
                </HStack>
              }
              actions={
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <HStack gap={2} align={"center"}>
                    <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
                      {asset.assetCode}
                    </P>

                    <ClipboardButton
                      value={asset.assetCode}
                      aria-label={`Salin kode aset ${asset.assetCode}`}
                    />
                  </HStack>

                  <Button
                    variant={"outline"}
                    loading={mutations.toggleAssetStatus.isPending}
                    onClick={async () => {
                      await mutations.toggleAssetStatus.mutateAsync(asset.id);
                      toast.success("Status aset berhasil diperbarui.");
                    }}
                  >
                    <AppIcon icon={ArrowsClockwiseIcon} />
                    {asset.status === "assigned"
                      ? "Tandai Dikembalikan"
                      : "Serahkan Kembali"}
                  </Button>
                </HStack>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const ActivitySubmenuView = (props: ActivitySubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // States
  const [category, setCategory] = useState<
    "all" | EmployeeActivityItem["category"]
  >("all");

  // Derived Values
  const filtered =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <SubmenuHistoryModal
          modalKey={`emp-activity-history-${employee.id}`}
          title={"Riwayat Audit & Aktivitas"}
          subtitle={employee.name}
          data={items}
          columns={ACTIVITY_COLUMNS}
          searchPlaceholder={"Cari aktivitas, aktor, kategori..."}
          searchAccessor={(row) =>
            `${row.title} ${row.description} ${row.actor} ${row.category}`
          }
        >
          <Button variant={"outline"} w={"full"}>
            {"Lihat Semua Aktivitas"}
          </Button>
        </SubmenuHistoryModal>
      }
    >
      <SubmenuSection title={"Riwayat Audit & Aktivitas"}>
        <VStack gap={2} w={"full"}>
          <HStack gap={2} px={3} flexWrap={"wrap"} w={"full"}>
            {ACTIVITY_FILTERS.map((filter) => (
              <Button
                key={filter.key}
                variant={category === filter.key ? "solid" : "outline"}
                onClick={() => setCategory(filter.key)}
              >
                {filter.label}
              </Button>
            ))}
          </HStack>

          <VStack px={3} py={3} w={"full"}>
            {isEmptyArray(filtered) && (
              <P fontSize={"sm"} color={"fg.subtle"}>
                {"Tidak ada aktivitas pada kategori ini."}
              </P>
            )}

            {!isEmptyArray(filtered) && (
              <Timeline.Root>
                {filtered.slice(0, 6).map((item) => {
                  const meta = getActivityMeta(item.category);
                  return (
                    <Timeline.Item key={item.id}>
                      <Timeline.Connector>
                        <Timeline.Separator />

                        <Timeline.Indicator
                          bg={`${meta.color}.subtle`}
                          color={`${meta.color}.fg`}
                        >
                          <AppIcon icon={meta.icon} />
                        </Timeline.Indicator>
                      </Timeline.Connector>

                      <Timeline.Content pb={4}>
                        <Timeline.Title>{item.title}</Timeline.Title>

                        <Timeline.Description>
                          {item.description}
                        </Timeline.Description>

                        <P fontSize={"sm"} color={"fg.subtle"} mt={1}>
                          {`${item.actor} • ${item.timestampLabel}`}
                        </P>
                      </Timeline.Content>
                    </Timeline.Item>
                  );
                })}
              </Timeline.Root>
            )}
          </VStack>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
