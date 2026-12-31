// src/features/hr/pages/hr.announcements.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateHrAnnouncementMutation,
  useHrAnnouncementsQuery,
  usePublishHrAnnouncementMutation,
} from "@/features/hr/hooks/use-announcements.query";
import type { HrAnnouncementRecord } from "@/features/hr/types/announcements.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { PaperPlaneTiltIcon, PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Judul Broadcast", type: "text" },
  {
    name: "audience",
    label: "Target Penerima",
    type: "text",
    defaultValue: "Seluruh Karyawan",
  },
  { name: "bodyHtml", label: "Isi Pengumuman", type: "textarea" },
  {
    name: "publishNow",
    label: "Kirim Sekarang",
    type: "switch",
    defaultValue: false,
  },
];

const COLUMNS: DataViewTableColumn<HrAnnouncementRecord>[] = [
  {
    key: "title",
    th: "Judul Broadcast",
    accessor: "title",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  { key: "audience", th: "Target", accessor: "audience", width: "180px" },
  { key: "sentAt", th: "Waktu Kirim", accessor: "sentAt", width: "140px" },
  {
    key: "status",
    th: "Status",
    accessor: "statusLabel",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.statusLabel}
      </Badge>
    ),
  },
];

export function HrAnnouncementsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const createModal = usePopDisclosure({ modalKey: "hr-announcement-create" });
  const { data, isLoading, isFetching } = useHrAnnouncementsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateHrAnnouncementMutation();
  const publishMutation = usePublishHrAnnouncementMutation();
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "publish",
          label: "Kirim Sekarang",
          icon: PaperPlaneTiltIcon,
          colorPalette: "green",
          hidden: (row: HrAnnouncementRecord) => row.status === "published",
          onClick: async (row: HrAnnouncementRecord) => {
            await publishMutation.mutateAsync(row.id);
            toast.success(`Pengumuman "${row.title}" berhasil dikirim.`);
          },
        },
      ] as DataViewItemActionsGenerator<HrAnnouncementRecord>[],
    }),
    [items, publishMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Pengumuman & Broadcast"}
        description={
          "Kirim pengumuman resmi ke seluruh karyawan atau per site/divisi."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Buat Broadcast"}
          </Button>
        }
      />
      <MasterTableShell
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada pengumuman"}
        emptyDescription={
          "Buat pengumuman atau broadcast pertama untuk seluruh karyawan."
        }
        emptyActionLabel={"Buat Broadcast"}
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
        modalKey={"hr-announcement-create"}
        title={"Buat Broadcast Pengumuman"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            title: String(v.title),
            audience: String(v.audience),
            bodyHtml: String(v.bodyHtml || ""),
            publishNow: Boolean(v.publishNow),
          });
          toast.success(
            v.publishNow
              ? "Pengumuman berhasil dikirim."
              : "Draf pengumuman berhasil disimpan.",
          );
        }}
      />
    </AppContentContainer>
  );
}
