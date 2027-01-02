// src/features/hr/components/employee-submenus/licenses/licenses-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { LicenseItem } from "@/features/hr/components/employee-submenus/licenses/license-item";
import { LicensesOverview } from "@/features/hr/components/employee-submenus/licenses/licenses-overview";
import {
  LICENSE_COLUMNS,
  LICENSE_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/licenses/licenses.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { LicensesSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { PlusIcon } from "@phosphor-icons/react";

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
    <EmployeeDetailSubmenuPanelLayout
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
      <VStack gap={3} p={4} w={"full"}>
        {!isEmptyArray(alertItems) && (
          <Alert.Root status={"warning"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{`${alertItems.length} sertifikat perlu pembaruan`}</Alert.Title>
            </Alert.Content>
          </Alert.Root>
        )}

        <LicensesOverview items={items} />
      </VStack>

      <EmployeeDetailSubmenuSection title={"Daftar Sertifikasi & Lisensi"}>
        <VStack gap={2} w={"full"}>
          {items.slice(0, 5).map((item) => (
            <LicenseItem
              key={item.id}
              item={item}
              isDeleting={mutations.deleteLicense.isPending}
              onDelete={async () => {
                await mutations.deleteLicense.mutateAsync(item.id);
                toast.info(`${item.name} dihapus.`);
              }}
            />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
