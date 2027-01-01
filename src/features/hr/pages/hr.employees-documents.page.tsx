// src/features/hr/pages/hr.employees-documents.page.tsx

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
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useEmployeeDocumentsQuery,
  useUploadEmployeeDocumentMutation,
  useVerifyEmployeeDocumentMutation,
} from "@/features/hr/hooks/use-employee-documents.query";
import type {
  DocumentVerificationStatus,
  EmployeeDocumentRecord,
} from "@/features/hr/types/employee-documents.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import {
  PlusIcon,
  SealCheckIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const STATUS_META: Record<
  DocumentVerificationStatus,
  { label: string; colorPalette: string }
> = {
  verified: { label: "Terverifikasi", colorPalette: "green" },
  pending_verification: { label: "Perlu Verifikasi", colorPalette: "orange" },
  rejected: { label: "Ditolak", colorPalette: "red" },
  expiring: { label: "Akan Berakhir", colorPalette: "orange" },
  missing: { label: "Belum Diunggah", colorPalette: "neutral" },
};

const DOC_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  { name: "documentName", label: "Nama Dokumen", type: "text" },
  {
    name: "category",
    label: "Kategori",
    type: "select",
    defaultValue: "contract",
    options: [
      { value: "contract", label: "Kontrak Kerja" },
      { value: "identity", label: "Identitas (KTP/KK/NPWP)" },
      { value: "certificate", label: "Sertifikat / Lisensi" },
      { value: "other", label: "Lainnya" },
    ],
  },
  { name: "expiresAt", label: "Berlaku Sampai", type: "date", optional: true },
];

const COLUMNS: DataViewTableColumn<EmployeeDocumentRecord>[] = [
  {
    key: "documentName",
    th: "Dokumen",
    accessor: "documentName",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.documentName}</P>,
  },
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    width: "220px",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  {
    key: "expiryLabel",
    th: "Berlaku Sampai",
    accessor: "expiryLabel",
    width: "150px",
  },
  {
    key: "verificationStatus",
    th: "Status",
    accessor: "verificationStatus",
    align: "start",
    width: "160px",
    cell: (row) => {
      const meta = STATUS_META[row.verificationStatus];
      return (
        <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
          {meta.label}
        </Badge>
      );
    },
  },
];

export function HrEmployeesDocumentsPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<EmployeeDocumentRecord | null>(null);

  const verifyModal = usePopDisclosure({ modalKey: "hr-edoc-verify" });
  const { data, isLoading, isFetching } = useEmployeeDocumentsQuery({
    page,
    pageSize,
    search,
  });
  const uploadMutation = useUploadEmployeeDocumentMutation();
  const verifyMutation = useVerifyEmployeeDocumentMutation();

  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "verify",
          label: "Verifikasi",
          icon: SealCheckIcon,
          iconWeight: "regular",
          colorPalette: "green",
          hidden: (row: EmployeeDocumentRecord) =>
            row.verificationStatus === "verified",
          onClick: (row: EmployeeDocumentRecord) => {
            setTarget(row);
            verifyModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<EmployeeDocumentRecord>[],
    }),
    [items, verifyModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Dokumen & Kontrak"}
        description={
          "Arsip kontrak kerja, SK, dokumen kepatuhan, dan verifikasi perubahan dokumen wajib dari ESS."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-edoc-upload"}
            title={"Unggah Dokumen Karyawan"}
            fields={DOC_FIELDS}
            isSubmitting={uploadMutation.isPending}
            onSubmitValues={async (v) => {
              const emp = DUMMY_EMPLOYEE_ITEMS.find(
                (e) => e.id === v.employeeId,
              );
              await uploadMutation.mutateAsync({
                employeeId: String(v.employeeId),
                employeeName: emp?.name,
                documentName: String(v.documentName),
                category: String(v.category),
                expiresAt: String(v.expiresAt || "") || null,
                fileId: `file-${Date.now()}`,
              });
              toast.success(
                "Dokumen berhasil dicatat dan menunggu verifikasi.",
              );
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Unggah Dokumen"}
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
                ((val) => {
                  setSearch(val);
                  setPage(1);
                })(e.target.value);
              }}
              placeholder={"Cari nama dokumen atau karyawan..."}
            />

            {Boolean(search.trim()) && (
              <Button
                variant={"ghost"}
                flexShrink={0}
                onClick={() => {
                  ((val) => {
                    setSearch(val);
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
                  ((val) => {
                    setSearch(val);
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
              title={"Belum ada dokumen karyawan"}
              description={
                "Unggah dokumen kontrak, KTP, KK, atau arsip kepegawaian lainnya."
              }
            >
              <MasterFormModal
                modalKey={"hr-edoc-upload-empty"}
                title={"Unggah Dokumen Karyawan"}
                fields={DOC_FIELDS}
                isSubmitting={uploadMutation.isPending}
                onSubmitValues={async (v) => {
                  const emp = DUMMY_EMPLOYEE_ITEMS.find(
                    (e) => e.id === v.employeeId,
                  );
                  await uploadMutation.mutateAsync({
                    employeeId: String(v.employeeId),
                    employeeName: emp?.name,
                    documentName: String(v.documentName),
                    category: String(v.category),
                    expiresAt: String(v.expiresAt || "") || null,
                    fileId: `file-${Date.now()}`,
                  });
                  toast.success(
                    "Dokumen berhasil dicatat dan menunggu verifikasi.",
                  );
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Unggah Dokumen"}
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

      <VerificationActionModal
        modalKey={"hr-edoc-verify"}
        title={"Verifikasi Dokumen"}
        description={
          target ? `${target.documentName} • ${target.employeeName}` : undefined
        }
        isSubmitting={verifyMutation.isPending}
        onConfirm={async (decision, note) => {
          if (!target) return;
          await verifyMutation.mutateAsync({
            id: target.id,
            decision: decision === "reject" ? "reject" : "verify",
            note,
          });
          toast.success(
            decision === "approve"
              ? "Dokumen berhasil diverifikasi."
              : "Dokumen ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
