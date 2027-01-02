// src/features/hr/components/employee-submenus/assets/assets-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { AssetItem } from "@/features/hr/components/employee-submenus/assets/asset-item";
import { AssetsOverview } from "@/features/hr/components/employee-submenus/assets/assets-overview";
import {
  ASSET_COLUMNS,
  ASSET_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/assets/assets.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { AssetsSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const AssetsSubmenuView = (props: AssetsSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-asset-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <EmployeeDetailSubmenuPanelLayout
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
      <Box p={4} w={"full"}>
        <AssetsOverview items={items} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Inventaris & Aset Dipegang"}>
        <VStack gap={2} w={"full"}>
          {items.slice(0, 5).map((asset) => (
            <AssetItem
              key={asset.id}
              asset={asset}
              isUpdating={mutations.toggleAssetStatus.isPending}
              onToggleStatus={async () => {
                await mutations.toggleAssetStatus.mutateAsync(asset.id);
                toast.success("Status aset berhasil diperbarui.");
              }}
            />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
