// src/features/hr/pages/hr.employees-documents.page.tsx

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
  useEmployeeDocumentsQuery,
  useUploadEmployeeDocumentMutation,
  useVerifyEmployeeDocumentMutation,
} from "@/features/hr/hooks/use-employee-documents.query";
import type {
  DocumentVerificationStatus,
  EmployeeDocumentRecord,
} from "@/features/hr/types/employee-documents.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { ApprovalActionModal } from "@/features/shared/components/approval-action.modal";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { CheckIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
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
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<{
    row: EmployeeDocumentRecord;
    mode: "verify" | "reject";
  } | null>(null);

  const uploadModal = usePopDisclosure({ modalKey: "hr-edoc-upload" });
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
          icon: CheckIcon,
          colorPalette: "green",
          hidden: (row: EmployeeDocumentRecord) =>
            row.verificationStatus === "verified",
          onClick: (row: EmployeeDocumentRecord) => {
            setTarget({ row, mode: "verify" });
            verifyModal.open();
          },
        },
        {
          key: "reject",
          label: "Tolak",
          icon: XIcon,
          colorPalette: "red",
          hidden: (row: EmployeeDocumentRecord) =>
            row.verificationStatus === "rejected",
          onClick: (row: EmployeeDocumentRecord) => {
            setTarget({ row, mode: "reject" });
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
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => uploadModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Unggah Dokumen"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari nama dokumen atau karyawan..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada dokumen karyawan"}
        emptyDescription={
          "Unggah dokumen kontrak, KTP, KK, atau arsip kepegawaian lainnya."
        }
        emptyActionLabel={"Unggah Dokumen"}
        onEmptyAction={() => uploadModal.open()}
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
        modalKey={"hr-edoc-upload"}
        title={"Unggah Dokumen Karyawan"}
        fields={DOC_FIELDS}
        isSubmitting={uploadMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await uploadMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            documentName: String(v.documentName),
            category: String(v.category),
            expiresAt: String(v.expiresAt || "") || null,
            fileId: `file-${Date.now()}`,
          });
          toast.success("Dokumen berhasil dicatat dan menunggu verifikasi.");
        }}
      />

      <ApprovalActionModal
        modalKey={"hr-edoc-verify"}
        mode={target?.mode === "reject" ? "reject" : "approve"}
        title={
          target?.mode === "reject" ? "Tolak Dokumen" : "Verifikasi Dokumen"
        }
        confirmLabel={target?.mode === "reject" ? "Tolak" : "Verifikasi"}
        description={
          target
            ? `${target.row.documentName} • ${target.row.employeeName}`
            : undefined
        }
        isSubmitting={verifyMutation.isPending}
        onConfirm={async (note) => {
          if (!target) return;
          await verifyMutation.mutateAsync({
            id: target.row.id,
            decision: target.mode,
            note,
          });
          toast.success(
            target.mode === "verify"
              ? "Dokumen berhasil diverifikasi."
              : "Dokumen ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
