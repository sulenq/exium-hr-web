// src/features/hr/pages/hr.leave-quotas.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useAdjustLeaveQuotaMutation,
  useLeaveQuotasQuery,
} from "@/features/hr/hooks/use-leave.query";
import type { LeaveQuotaRecord } from "@/features/hr/types/leave.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  PencilSimpleIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const ADJUST_QUOTA_FIELDS: MasterFormFieldDef[] = [
  {
    name: "total",
    label: "Kuota Tahunan (hari)",
    type: "number",
    min: 0,
    max: 365,
  },
  {
    name: "carriedOver",
    label: "Carry Over / Saldo Terbawa (hari)",
    type: "number",
    min: 0,
    max: 365,
  },
  {
    name: "used",
    label: "Terpakai (hari)",
    type: "number",
    min: 0,
    max: 365,
  },
  {
    name: "note",
    label: "Alasan Penyesuaian / Anulir",
    type: "textarea",
    placeholder: "Tuliskan alasan koreksi atau anulir kuota cuti...",
  },
];

const COLUMNS: DataViewTableColumn<LeaveQuotaRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell
        employeeId={row.employeeId}
        name={row.employeeName}
        subtitle={row.department}
      />
    ),
  },
  {
    key: "leaveTypeName",
    th: "Jenis & Tahun",
    accessor: "leaveTypeName",
    width: "160px",
    cell: (row) => (
      <VStack>
        <P>{row.leaveTypeName}</P>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {String(row.year)}
        </P>
      </VStack>
    ),
  },
  {
    key: "total",
    th: "Kuota",
    accessor: "total",
    align: "end",
    width: "90px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{String(row.total)}</P>
    ),
  },
  {
    key: "carriedOver",
    th: "Carry Over",
    accessor: "carriedOver",
    align: "end",
    width: "110px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{String(row.carriedOver)}</P>
    ),
  },
  {
    key: "used",
    th: "Terpakai",
    accessor: "used",
    align: "end",
    width: "100px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{String(row.used)}</P>
    ),
  },
  {
    key: "remaining",
    th: "Sisa",
    accessor: "remaining",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={
          row.remaining < 0 ? "red" : row.remaining <= 2 ? "orange" : "green"
        }
      >
        {`${row.remaining} hari`}
      </Badge>
    ),
  },
  {
    key: "updatedByName",
    th: "Pembaruan Terakhir",
    accessor: "updatedByName",
    width: "210px",
    cell: (row) => (
      <VStack>
        <P>{row.updatedByName ?? "-"}</P>

        {row.adjustmentNote && (
          <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
            {row.adjustmentNote}
          </P>
        )}
      </VStack>
    ),
  },
];

export function HrLeaveQuotasPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<LeaveQuotaRecord | null>(null);

  // Hooks
  const adjustModal = usePopDisclosure({ modalKey: "hr-leave-quota-adjust" });
  const { data, isLoading, isFetching, isError, refetch } = useLeaveQuotasQuery(
    {
      page,
      pageSize,
      search,
    },
  );
  const adjustMutation = useAdjustLeaveQuotaMutation();

  // Derived Values
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "adjust",
          label: "Edit / Anulir Kuota",
          icon: PencilSimpleIcon,
          onClick: (row: LeaveQuotaRecord) => {
            setEditing(row);
            adjustModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<LeaveQuotaRecord>[],
    }),
    [items, adjustModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Kuota Cuti"}
        description={
          "Kelola, sesuaikan, atau anulir saldo cuti tahunan per karyawan lengkap dengan catatan audit."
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
        {(!(!isLoading && !isError && items.length === 0) ||
          Boolean(search.trim())) && (
          <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
            <SearchInput
              value={search}
              onChange={(e) => {
                ((v) => {
                  setSearch(v);
                  setPage(1);
                })(e.target.value);
              }}
              placeholder={"Cari nama karyawan, divisi, atau jenis cuti..."}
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

        {!isLoading && isError && (
          <Center flex={1} p={8} w={"full"}>
            <StateRetry
              onRetry={() => {
                void refetch();
              }}
            />
          </Center>
        )}

        {!isLoading &&
          !isError &&
          items.length === 0 &&
          Boolean(search.trim()) && (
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

        {!isLoading && !isError && items.length === 0 && !search.trim() && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoData
              title={"Belum ada data kuota cuti"}
              description={
                "Saldo dan alokasi kuota cuti karyawan akan tampil setelah dikonfigurasi."
              }
            />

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

        {!isLoading && !isError && items.length > 0 && (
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

      <MasterFormModal
        modalKey={"hr-leave-quota-adjust"}
        title={
          editing
            ? `Sesuaikan Kuota — ${editing.employeeName}`
            : "Sesuaikan Kuota Cuti"
        }
        submitLabel={"Simpan Perubahan"}
        fields={ADJUST_QUOTA_FIELDS}
        initialValues={
          editing
            ? {
                total: editing.total,
                carriedOver: editing.carriedOver,
                used: editing.used,
                note: editing.adjustmentNote ?? "",
              }
            : undefined
        }
        isSubmitting={adjustMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await adjustMutation.mutateAsync({
            id: editing.id,
            payload: {
              total: Number(v.total),
              carriedOver: Number(v.carriedOver),
              used: Number(v.used),
              note: String(v.note),
            },
          });
          toast.success(
            `Kuota cuti ${editing.employeeName} berhasil diperbarui.`,
          );
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
