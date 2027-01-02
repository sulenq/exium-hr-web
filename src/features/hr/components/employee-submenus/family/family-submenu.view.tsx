// src/features/hr/components/employee-submenus/family/family-submenu.view.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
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
  EmployeeFamilyMember,
  FamilySubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { PhoneCallIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";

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
