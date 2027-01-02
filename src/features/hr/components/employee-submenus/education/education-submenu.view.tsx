// src/features/hr/components/employee-submenus/education/education-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { EducationItem } from "@/features/hr/components/employee-submenus/education/education-item";
import { EDUCATION_FORM_FIELDS } from "@/features/hr/components/employee-submenus/education/education.constants";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { EducationSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const EducationSubmenuView = (props: EducationSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const modalKey = `emp-edu-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <EmployeeDetailSubmenuPanelLayout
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
      <EmployeeDetailSubmenuSection title={"Riwayat Pendidikan Formal"}>
        <VStack gap={2} w={"full"}>
          {data.items.map((education) => (
            <EducationItem key={education.id} education={education} />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>

      <EmployeeDetailSubmenuSection title={"Keahlian & Kompetensi"}>
        <HStack gap={2} px={3} py={3} flexWrap={"wrap"}>
          {data.skills.map((skill) => (
            <Badge key={skill} variant={"subtle"} colorPalette={"neutral"}>
              {skill}
            </Badge>
          ))}
        </HStack>
      </EmployeeDetailSubmenuSection>

      <EmployeeDetailSubmenuSection title={"Bahasa"}>
        <HStack gap={2} px={3} py={3} flexWrap={"wrap"}>
          {data.languages.map((lang) => (
            <Badge key={lang} variant={"subtle"} colorPalette={"neutral"}>
              {lang}
            </Badge>
          ))}
        </HStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
