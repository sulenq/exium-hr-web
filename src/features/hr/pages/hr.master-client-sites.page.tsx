// src/features/hr/pages/hr.master-client-sites.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { ConfirmationTrigger } from "@/design-system/components/feedback/confirmation-trigger/confirmation-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateMasterClientSiteMutation,
  useDeleteMasterClientSiteMutation,
  useMasterClientSitesQuery,
  useUpdateMasterClientSiteMutation,
} from "@/features/hr/hooks/master/use-master-client-sites.query";
import type { MasterClientSite } from "@/features/hr/types/master/master-client-sites.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { formatNumber } from "@/shared/utils/formatter/number.formatter";
import {
  EyeIcon,
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const SITE_FIELDS: MasterFormFieldDef[] = [
  { name: "clientName", label: "Nama Klien", type: "text" },
  {
    name: "siteCode",
    label: "Kode Site",
    type: "text",
    placeholder: "SITE-04",
  },
  { name: "siteName", label: "Nama Site", type: "text" },
  { name: "picName", label: "PIC Lapangan", type: "text", optional: true },
  { name: "city", label: "Kota", type: "text" },
  { name: "umkAmount", label: "UMK Kota (Rp)", type: "number", min: 0 },
  { name: "contractStart", label: "Mulai Kontrak", type: "date" },
  { name: "contractEnd", label: "Akhir Kontrak", type: "date" },
  {
    name: "requiredHeadcount",
    label: "Kuota Personel",
    type: "number",
    min: 1,
  },
  {
    name: "cutoffDay",
    label: "Tanggal Cut-off",
    type: "number",
    min: 1,
    max: 31,
    defaultValue: 25,
  },
];

const STATUS_META = {
  active: { label: "Aktif", colorPalette: "green" },
  understaffed: { label: "Kurang Personel", colorPalette: "orange" },
  expiring: { label: "Segera Berakhir", colorPalette: "red" },
  archived: { label: "Arsip", colorPalette: "neutral" },
} as const;

const COLUMNS: DataViewTableColumn<MasterClientSite>[] = [
  {
    key: "site",
    th: "Klien & Site",
    accessor: "clientName",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <VStack gap={0.5}>
        <P fontWeight={"medium"}>{row.clientName}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {`${row.siteName} (${row.siteCode})`}
        </P>
      </VStack>
    ),
  },
  {
    key: "city",
    th: "Kota / UMK",
    accessor: "city",
    width: "170px",
    cell: (row) => (
      <VStack gap={0.5}>
        <P>{row.city}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {`Rp ${formatNumber(row.umkAmount, { locale: "id-ID" })}`}
        </P>
      </VStack>
    ),
  },
  {
    key: "contract",
    th: "Periode Kontrak",
    accessor: "contractEnd",
    width: "190px",
    cell: (row) => `${row.contractStart} – ${row.contractEnd}`,
  },
  {
    key: "quota",
    th: "Kuota",
    accessor: "requiredHeadcount",
    align: "end",
    width: "90px",
    cell: (row) => `${row.assignedHeadcount} / ${row.requiredHeadcount}`,
  },
  {
    key: "cutoff",
    th: "Cut-off",
    accessor: "cutoffDay",
    align: "end",
    width: "90px",
    cell: (row) => `Tgl ${row.cutoffDay}`,
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "140px",
    cell: (row) => {
      const meta = STATUS_META[row.status];
      return (
        <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
          {meta.label}
        </Badge>
      );
    },
  },
];

export function HrMasterClientSitesPage() {
  // Contexts
  const { open: openContextPanel } = useContextPanel();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterClientSite | null>(null);

  // Hooks
  const createModal = usePopDisclosure({ modalKey: "hr-master-site-create" });
  const editModal = usePopDisclosure({ modalKey: "hr-master-site-edit" });
  const { data, isLoading, isFetching } = useMasterClientSitesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterClientSiteMutation();
  const updateMutation = useUpdateMasterClientSiteMutation();
  const deleteMutation = useDeleteMasterClientSiteMutation();

  // Derived Values
  const items = data?.items ?? [];
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "detail",
          label: "Pos Checkpoint",
          icon: EyeIcon,
          onClick: (row: MasterClientSite) => {
            openContextPanel(
              <>
                <ContextPanel.Header pl={{ base: 4, md: 2 }} pr={4}>
                  <P fontWeight={"semibold"} lineClamp={1}>
                    {row.siteName}
                  </P>
                </ContextPanel.Header>
                <ContextPanel.Body pl={{ base: 4, md: 0 }} pr={4} pt={2} pb={0}>
                  <VStack gap={3} w={"full"}>
                    <P fontSize={"sm"} color={"fg.muted"}>
                      {`${row.clientName} • PIC: ${row.picName ?? "-"}`}
                    </P>
                    <P fontSize={"sm"} fontWeight={"medium"}>
                      {`Daftar Checkpoint (${row.checkpoints.length})`}
                    </P>
                    {row.checkpoints.map((cp) => (
                      <VStack
                        key={cp.id}
                        p={3}
                        bg={"bg.body"}
                        rounded={"md"}
                        gap={0.5}
                        w={"full"}
                      >
                        <P fontWeight={"medium"}>{`${cp.order}. ${cp.name}`}</P>
                        <P fontSize={"xs"} color={"fg.subtle"}>
                          {`Token QR: ${cp.qrCodeToken}`}
                        </P>
                      </VStack>
                    ))}
                  </VStack>
                </ContextPanel.Body>
              </>,
              { maxW: "420px" },
            );
          },
        },
        {
          key: "edit",
          label: "Ubah",
          icon: NotePencilIcon,
          onClick: (row: MasterClientSite) => {
            setEditing(row);
            editModal.open();
          },
        },
        {
          key: "delete",
          label: "Hapus",
          icon: TrashIcon,
          colorPalette: "red",
          modal: {
            triggerComponent: (row: MasterClientSite) => (
              <ConfirmationTrigger
                modalKey={`hr-master-site-delete-${row.id}`}
                title={"Hapus Client Site"}
                description={`Site ${row.siteName} (${row.clientName}) akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Site ${row.siteName} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterClientSite>[],
    }),
    [items, openContextPanel, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Klien & Kontrak Site"}
        description={
          "Master klien outsourcing, penempatan, UMK kota, durasi kontrak, dan pos checkpoint patroli."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Site"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari klien, nama site, atau kota..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada client site"}
        emptyDescription={
          "Tambahkan klien dan kontrak site penempatan karyawan."
        }
        emptyActionLabel={"Tambah Site"}
        onEmptyAction={() => createModal.open()}
      >
        <DataViewTable.Root
          data={dataList.data}
          columns={dataList.columns}
          itemActions={dataList.itemActions}
          withStickyMenu={true}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>

      <MasterFormModal
        modalKey={"hr-master-site-create"}
        title={"Tambah Klien & Kontrak Site"}
        fields={SITE_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (values) => {
          await createMutation.mutateAsync({
            clientName: String(values.clientName),
            siteCode: String(values.siteCode),
            siteName: String(values.siteName),
            picName: String(values.picName || ""),
            city: String(values.city),
            umkAmount: Number(values.umkAmount),
            contractStart: String(values.contractStart),
            contractEnd: String(values.contractEnd),
            requiredHeadcount: Number(values.requiredHeadcount),
            cutoffDay: Number(values.cutoffDay),
          });
          toast.success("Client site baru berhasil ditambahkan.");
        }}
      />

      <MasterFormModal
        modalKey={"hr-master-site-edit"}
        title={"Ubah Klien & Kontrak Site"}
        fields={SITE_FIELDS}
        initialValues={
          editing
            ? {
                clientName: editing.clientName,
                siteCode: editing.siteCode,
                siteName: editing.siteName,
                picName: editing.picName,
                city: editing.city,
                umkAmount: editing.umkAmount,
                contractStart: editing.contractStart,
                contractEnd: editing.contractEnd,
                requiredHeadcount: editing.requiredHeadcount,
                cutoffDay: editing.cutoffDay,
              }
            : undefined
        }
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              clientName: String(values.clientName),
              siteCode: String(values.siteCode),
              siteName: String(values.siteName),
              picName: String(values.picName || ""),
              city: String(values.city),
              umkAmount: Number(values.umkAmount),
              contractStart: String(values.contractStart),
              contractEnd: String(values.contractEnd),
              requiredHeadcount: Number(values.requiredHeadcount),
              cutoffDay: Number(values.cutoffDay),
            },
          });
          toast.success(`Site ${String(values.siteName)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
