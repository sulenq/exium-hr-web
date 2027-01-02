// src/features/hr/components/employee-submenus/assets/assets-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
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
  AssetsSubmenuViewProps,
  EmployeeAssetItem,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { ArrowsClockwiseIcon, PlusIcon } from "@phosphor-icons/react";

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
