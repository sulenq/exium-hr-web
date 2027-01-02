// src/features/hr/components/employee-submenus/education/education-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import {
  SubmenuListItem,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { EducationSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PlusIcon } from "@phosphor-icons/react";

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
