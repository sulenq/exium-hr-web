// src/features/hr/components/employee-submenus/submenu-personal.views.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { SubmenuSection } from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  ActivitySubmenuViewProps,
  AssetsSubmenuViewProps,
  EducationSubmenuViewProps,
  EmployeeActivityItem,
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
import { Fragment, useState } from "react";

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

export const FamilySubmenuView = (props: FamilySubmenuViewProps) => {
  // Props
  const { employeeId, items } = props;

  // Hooks
  const modalKey = `emp-family-create-${employeeId}`;
  const addModal = usePopDisclosure({ modalKey });
  const mutations = useEmployeeSubmenuMutations(employeeId);

  // Derived Values
  const emergencyContacts = items.filter((member) => member.isEmergencyContact);

  return (
    <VStack gap={4} w={"full"}>
      {!isEmptyArray(emergencyContacts) && (
        <SubmenuSection title={"Kontak Darurat Prioritas"}>
          {emergencyContacts.map((contact, idx) => (
            <Fragment key={`ec-${contact.id}`}>
              {idx > 0 && <Separator />}

              <HStack
                justify={"space-between"}
                align={"center"}
                gap={3}
                px={4}
                py={3}
              >
                <VStack flex={1} minW={0} gap={1}>
                  <HStack gap={2} align={"center"}>
                    <P fontWeight={"semibold"}>{contact.name}</P>

                    <Badge variant={"subtle"} colorPalette={"red"}>
                      {contact.relation}
                    </Badge>
                  </HStack>

                  {contact.phone && (
                    <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
                      {contact.phone}
                    </P>
                  )}
                </VStack>

                {contact.phone && (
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
                )}
              </HStack>
            </Fragment>
          ))}
        </SubmenuSection>
      )}

      <SubmenuSection
        title={"Anggota Keluarga & Tanggungan"}
        action={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => addModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah"}
          </Button>
        }
      >
        {items.map((member, idx) => (
          <Fragment key={member.id}>
            {idx > 0 && <Separator />}

            <HStack
              justify={"space-between"}
              align={"start"}
              gap={3}
              px={4}
              py={3}
            >
              <VStack flex={1} minW={0} gap={1}>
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

                <P fontSize={"sm"} color={"fg.subtle"}>
                  {[member.occupation, member.phone]
                    .filter(Boolean)
                    .join(" • ") || "Tidak ada catatan tambahan"}
                </P>
              </VStack>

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
            </HStack>
          </Fragment>
        ))}
      </SubmenuSection>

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
      />
    </VStack>
  );
};

export const EducationSubmenuView = (props: EducationSubmenuViewProps) => {
  // Props
  const { employeeId, data } = props;

  // Hooks
  const modalKey = `emp-edu-create-${employeeId}`;
  const addModal = usePopDisclosure({ modalKey });
  const mutations = useEmployeeSubmenuMutations(employeeId);

  return (
    <VStack gap={4} w={"full"}>
      <SubmenuSection
        title={"Riwayat Pendidikan Formal"}
        action={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => addModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah"}
          </Button>
        }
      >
        {data.items.map((edu, idx) => (
          <Fragment key={edu.id}>
            {idx > 0 && <Separator />}

            <VStack gap={1} px={4} py={3}>
              <HStack justify={"space-between"} align={"start"} gap={2}>
                <P fontWeight={"medium"}>{edu.institution}</P>

                <Badge variant={"subtle"} colorPalette={"cyan"}>
                  {edu.level}
                </Badge>
              </HStack>

              <P fontSize={"sm"} color={"fg.muted"}>
                {edu.major}
              </P>

              <P fontSize={"sm"} color={"fg.subtle"}>
                {[
                  edu.periodLabel,
                  edu.gpa ? `IPK ${edu.gpa}` : undefined,
                  edu.city,
                ]
                  .filter(Boolean)
                  .join(" • ")}
              </P>
            </VStack>
          </Fragment>
        ))}
      </SubmenuSection>

      <SubmenuSection title={"Keahlian & Kompetensi"}>
        <HStack gap={2} p={4} flexWrap={"wrap"}>
          {data.skills.map((skill) => (
            <Badge key={skill} variant={"subtle"} colorPalette={"blue"}>
              {skill}
            </Badge>
          ))}
        </HStack>
      </SubmenuSection>

      <SubmenuSection title={"Bahasa"}>
        <HStack gap={2} p={4} flexWrap={"wrap"}>
          {data.languages.map((lang) => (
            <Badge key={lang} variant={"subtle"} colorPalette={"neutral"}>
              {lang}
            </Badge>
          ))}
        </HStack>
      </SubmenuSection>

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
      />
    </VStack>
  );
};

export const AssetsSubmenuView = (props: AssetsSubmenuViewProps) => {
  // Props
  const { employeeId, items } = props;

  // Hooks
  const modalKey = `emp-asset-create-${employeeId}`;
  const addModal = usePopDisclosure({ modalKey });
  const mutations = useEmployeeSubmenuMutations(employeeId);

  return (
    <VStack gap={4} w={"full"}>
      <SubmenuSection
        title={"Inventaris & Aset Dipegang"}
        action={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => addModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Catat Aset"}
          </Button>
        }
      >
        {items.map((asset, idx) => (
          <Fragment key={asset.id}>
            {idx > 0 && <Separator />}

            <VStack gap={3} px={4} py={3}>
              <HStack justify={"space-between"} align={"start"} gap={2}>
                <VStack flex={1} minW={0} gap={1}>
                  <P fontWeight={"medium"}>{asset.name}</P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`SN: ${asset.serialNumber} • Diserahkan ${asset.handedOverAt}`}
                  </P>
                </VStack>

                <HStack gap={2} flexShrink={0}>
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
              </HStack>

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
            </VStack>
          </Fragment>
        ))}
      </SubmenuSection>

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
      />
    </VStack>
  );
};

export const ActivitySubmenuView = (props: ActivitySubmenuViewProps) => {
  // Props
  const { items } = props;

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
    <VStack gap={4} w={"full"}>
      <HStack gap={2} flexWrap={"wrap"} w={"full"}>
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

      <SubmenuSection title={"Riwayat Audit & Aktivitas"}>
        <VStack p={4}>
          {isEmptyArray(filtered) && (
            <P fontSize={"sm"} color={"fg.subtle"}>
              {"Tidak ada aktivitas pada kategori ini."}
            </P>
          )}

          {!isEmptyArray(filtered) && (
            <Timeline.Root>
              {filtered.map((item) => {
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
      </SubmenuSection>
    </VStack>
  );
};

