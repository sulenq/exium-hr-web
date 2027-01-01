// src/features/hr/pages/hr.announcements.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreateHrAnnouncementMutation,
  useHrAnnouncementsQuery,
  usePublishHrAnnouncementMutation,
} from "@/features/hr/hooks/use-announcements.query";
import type { HrAnnouncementRecord } from "@/features/hr/types/announcements.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  PaperPlaneTiltIcon,
  PlusIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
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
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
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
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Buat Broadcast"}
            </Button>
          </MasterFormModal>
        }
      />
      <VStack
        flex={1}
        w={"full"}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        {(!(!isLoading && items.length === 0) || Boolean(search.trim())) && (
          <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
            <SearchInput
              value={search}
              onChange={(e) => {
                ((v) => {
                  setSearch(v);
                  setPage(1);
                })(e.target.value);
              }}
              placeholder={"Cari data..."}
            />

            {Boolean(search.trim()) && (
              <Button
                variant={"ghost"}
                flexShrink={0}
                onClick={() => {
                  ((v) => {
                    setSearch(v);
                    setPage(1);
                  })("");
                  setPage(1);
                }}
              >
                <AppIcon icon={ArrowCounterClockwiseIcon} />
                {"Reset"}
              </Button>
            )}
          </ActionHeaderScrollContainer>
        )}

        {isLoading && (
          <VStack flex={1} minH={"260px"} p={4} w={"full"}>
            <Skeleton flex={1} minH={"260px"} w={"full"} />
          </VStack>
        )}

        {!isLoading && items.length === 0 && Boolean(search.trim()) && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoResult query={search.trim() || "filter"}>
              <Button
                variant={"ghost"}
                onClick={() => {
                  ((v) => {
                    setSearch(v);
                    setPage(1);
                  })("");
                  setPage(1);
                }}
              >
                <AppIcon icon={ArrowCounterClockwiseIcon} />
                {"Reset Pencarian"}
              </Button>
            </StateNoResult>

            {isFetching && (
              <Box
                pos={"absolute"}
                inset={0}
                bg={"bg.canvas/50"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                zIndex={2}
              >
                <Loader size={"md"} />
              </Box>
            )}
          </Center>
        )}

        {!isLoading && items.length === 0 && !search.trim() && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoData
              title={"Belum ada pengumuman"}
              description={
                "Buat pengumuman atau broadcast pertama untuk seluruh karyawan."
              }
            >
              <MasterFormModal
                modalKey={"hr-announcement-create-empty"}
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
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Buat Broadcast"}
                </Button>
              </MasterFormModal>
            </StateNoData>

            {isFetching && (
              <Box
                pos={"absolute"}
                inset={0}
                bg={"bg.canvas/50"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                zIndex={2}
              >
                <Loader size={"md"} />
              </Box>
            )}
          </Center>
        )}

        {!isLoading && items.length > 0 && (
          <>
            <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
              <DataViewTable.Root
                data={dataList.data}
                columns={dataList.columns}
                itemActions={dataList.itemActions}
                withStickyMenu={true}
              >
                <DataViewTable.Header />
                <DataViewTable.Body />
              </DataViewTable.Root>

              {isFetching && (
                <Box
                  pos={"absolute"}
                  inset={0}
                  bg={"bg.canvas/50"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  zIndex={2}
                >
                  <Loader size={"md"} />
                </Box>
              )}
            </VStack>

            <DataViewFooter
              page={page}
              pageSize={pageSize}
              currentDataLength={items.length}
              totalData={pagination?.totalItems ?? items.length}
              totalPage={pagination?.totalPages ?? 1}
              setPage={setPage}
              setPageSize={(nextSize) => {
                setPageSize(nextSize);
                setPage(1);
              }}
            />
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
