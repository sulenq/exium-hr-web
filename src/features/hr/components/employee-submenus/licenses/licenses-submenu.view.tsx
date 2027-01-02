// src/features/hr/components/employee-submenus/licenses/licenses-submenu.view.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Alert } from "@/design-system/components/feedback/alert/alert";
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
  EmployeeLicenseItem,
  LicensesSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { PlusIcon, TrashIcon } from "@phosphor-icons/react";

const LICENSE_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Sertifikasi / Lisensi", type: "text" },
  { name: "issuer", label: "Lembaga Penerbit", type: "text" },
  { name: "licenseNumber", label: "Nomor Sertifikat / STR", type: "text" },
  {
    name: "expiryLabel",
    label: "Berlaku Sampai",
    type: "text",
    placeholder: "Des 2028",
  },
];

const LICENSE_COLUMNS: DataViewTableColumn<EmployeeLicenseItem>[] = [
  {
    key: "name",
    th: "Sertifikasi / Lisensi",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "issuer",
    th: "Penerbit",
    accessor: "issuer",
    width: "180px",
  },
  {
    key: "licenseNumber",
    th: "Nomor Sertifikat",
    accessor: "licenseNumber",
    width: "180px",
    cell: (row) => (
      <P fontSize={"sm"} fontFamily={"mono"}>
        {row.licenseNumber}
      </P>
    ),
  },
  {
    key: "expiryLabel",
    th: "Berlaku s/d",
    accessor: "expiryLabel",
    width: "130px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={
          row.status === "active"
            ? "green"
            : row.status === "expiring_soon"
              ? "orange"
              : "red"
        }
      >
        {row.status === "active"
          ? "Aktif"
          : row.status === "expiring_soon"
            ? "Segera Habis"
            : "Expired"}
      </Badge>
    ),
  },
];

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
    <SubmenuPanelLayout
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
      <SubmenuSection title={"Daftar Sertifikasi & Lisensi"}>
        <VStack gap={2} w={"full"}>
          {!isEmptyArray(alertItems) && (
            <Alert.Root status={"warning"}>
              <Alert.Indicator />

              <Alert.Content>
                <Alert.Title>{`${alertItems.length} Sertifikat Perlu Pembaruan`}</Alert.Title>

                <Alert.Description>
                  {"Segera jadwalkan perpanjangan sebelum masa berlaku habis."}
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}

          <VStack gap={2} w={"full"}>
            {items.slice(0, 5).map((item) => (
              <SubmenuListItem
                key={item.id}
                title={item.name}
                meta={`${item.issuer} • Berlaku s/d ${item.expiryLabel}`}
                right={
                  <Badge
                    variant={"subtle"}
                    colorPalette={
                      item.status === "active"
                        ? "green"
                        : item.status === "expiring_soon"
                          ? "orange"
                          : "red"
                    }
                  >
                    {item.status === "active"
                      ? "Aktif"
                      : item.status === "expiring_soon"
                        ? "Segera Habis"
                        : "Expired"}
                  </Badge>
                }
                actions={
                  <HStack justify={"space-between"} align={"center"} gap={2}>
                    <HStack gap={2} align={"center"} minW={0}>
                      <P
                        fontSize={"sm"}
                        fontFamily={"mono"}
                        color={"fg.muted"}
                        lineClamp={1}
                      >
                        {item.licenseNumber}
                      </P>

                      <ClipboardButton
                        value={item.licenseNumber}
                        aria-label={`Salin nomor ${item.name}`}
                      />
                    </HStack>

                    <IconButton
                      variant={"ghost"}
                      colorPalette={"red"}
                      aria-label={`Hapus ${item.name}`}
                      loading={mutations.deleteLicense.isPending}
                      onClick={async () => {
                        await mutations.deleteLicense.mutateAsync(item.id);
                        toast.info(`${item.name} dihapus.`);
                      }}
                    >
                      <AppIcon icon={TrashIcon} />
                    </IconButton>
                  </HStack>
                }
              />
            ))}
          </VStack>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
