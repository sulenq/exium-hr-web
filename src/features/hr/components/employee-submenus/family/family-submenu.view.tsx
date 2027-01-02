// src/features/hr/components/employee-submenus/family/family-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { FamilyEmergencyItem } from "@/features/hr/components/employee-submenus/family/family-emergency-item";
import { FamilyItem } from "@/features/hr/components/employee-submenus/family/family-item";
import {
  FAMILY_COLUMNS,
  FAMILY_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/family/family.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { FamilySubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { PlusIcon } from "@phosphor-icons/react";

export const FamilySubmenuView = (props: FamilySubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-family-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const emergencyContacts = items.filter((member) => member.isEmergencyContact);

  return (
    <EmployeeDetailSubmenuPanelLayout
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
        <EmployeeDetailSubmenuSection title={"Kontak Darurat Prioritas"}>
          <VStack gap={2} w={"full"}>
            {emergencyContacts.map((contact) => (
              <FamilyEmergencyItem key={`ec-${contact.id}`} contact={contact} />
            ))}
          </VStack>
        </EmployeeDetailSubmenuSection>
      )}

      <EmployeeDetailSubmenuSection title={"Anggota Keluarga & Tanggungan"}>
        <VStack gap={2} w={"full"}>
          {items.slice(0, 5).map((member) => (
            <FamilyItem
              key={member.id}
              member={member}
              isDeleting={mutations.deleteFamilyMember.isPending}
              onDelete={async () => {
                await mutations.deleteFamilyMember.mutateAsync(member.id);
                toast.info(`${member.name} dihapus.`);
              }}
            />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
