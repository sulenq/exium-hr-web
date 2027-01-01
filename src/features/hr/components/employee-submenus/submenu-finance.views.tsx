// src/features/hr/components/employee-submenus/submenu-finance.views.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { FileItem } from "@/design-system/components/data-display/file-item/file-item";
import { MaskedText } from "@/design-system/components/data-display/masked-text/masked-text";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuListItem,
  SubmenuMetricTile,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  DocumentsSubmenuViewProps,
  EmployeeDocumentItem,
  EmployeeLoanItem,
  EmployeePayrollHistoryItem,
  EmployeeReimbursementItem,
  LoansSubmenuViewProps,
  PayrollSubmenuViewProps,
  ReimbursementsSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import {
  DownloadSimpleIcon,
  PlusIcon,
  SealCheckIcon,
  UploadSimpleIcon,
} from "@phosphor-icons/react";
import { Fragment } from "react";

const DOC_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "slotName", label: "Jenis / Nama Dokumen", type: "text" },
  {
    name: "fileName",
    label: "Nama File",
    type: "text",
    placeholder: "mcu-2026.pdf",
  },
  {
    name: "isMandatory",
    label: "Dokumen Wajib (Perlu Verifikasi)",
    type: "switch",
    defaultValue: true,
  },
  { name: "note", label: "Catatan", type: "textarea", optional: true },
];

const REIMB_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Judul Klaim / SPPD", type: "text" },
  {
    name: "category",
    label: "Kategori",
    type: "select",
    defaultValue: "Medis",
    options: [
      { value: "Medis", label: "Medis" },
      { value: "Operasional", label: "Operasional" },
      { value: "SPPD", label: "Perjalanan Dinas (SPPD)" },
    ],
  },
  { name: "dateLabel", label: "Tanggal", type: "text" },
  {
    name: "amountLabel",
    label: "Nominal (Rp)",
    type: "text",
    placeholder: "Rp 250.000",
  },
  {
    name: "receiptFile",
    label: "Lampiran Kwitansi",
    type: "text",
    placeholder: "kwitansi.jpg",
  },
];

const LOAN_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "title", label: "Keterangan Pinjaman / Kas Bon", type: "text" },
  {
    name: "principalLabel",
    label: "Total Pinjaman",
    type: "text",
    placeholder: "Rp 2.000.000",
  },
  {
    name: "monthlyLabel",
    label: "Cicilan per Bulan",
    type: "text",
    placeholder: "Rp 500.000",
  },
  {
    name: "totalInstallments",
    label: "Tenor (Bulan)",
    type: "number",
    min: 1,
    max: 36,
  },
];

const DOCUMENT_COLUMNS: DataViewTableColumn<EmployeeDocumentItem>[] = [
  {
    key: "slotName",
    th: "Jenis Dokumen",
    accessor: "slotName",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.slotName}</P>,
  },
  {
    key: "fileName",
    th: "File",
    accessor: "fileName",
    width: "minmax(180px, 1fr)",
  },
  {
    key: "isMandatory",
    th: "Wajib",
    accessor: "isMandatory",
    width: "90px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.isMandatory ? "blue" : "neutral"}
      >
        {row.isMandatory ? "Wajib" : "Opsional"}
      </Badge>
    ),
  },
  {
    key: "updatedAtLabel",
    th: "Diperbarui",
    accessor: "updatedAtLabel",
    width: "130px",
  },
  {
    key: "updatedBy",
    th: "Oleh",
    accessor: "updatedBy",
    width: "150px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "150px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={
          row.status === "verified"
            ? "green"
            : row.status === "pending_verification"
              ? "orange"
              : "red"
        }
      >
        {row.status === "verified"
          ? "Terverifikasi"
          : row.status === "pending_verification"
            ? "Perlu Verifikasi"
            : row.status === "missing"
              ? "Belum Ada"
              : "Ditolak"}
      </Badge>
    ),
  },
];

const PAYROLL_HISTORY_COLUMNS: DataViewTableColumn<EmployeePayrollHistoryItem>[] =
  [
    {
      key: "periodLabel",
      th: "Periode",
      accessor: "periodLabel",
      sortable: true,
      width: "minmax(160px, 1fr)",
      cell: (row) => <P fontWeight={"medium"}>{row.periodLabel}</P>,
    },
    {
      key: "grossAmount",
      th: "Bruto",
      accessor: "grossAmount",
      align: "end",
      width: "150px",
    },
    {
      key: "deductionAmount",
      th: "Potongan",
      accessor: "deductionAmount",
      align: "end",
      width: "140px",
    },
    {
      key: "netAmount",
      th: "Take Home Pay",
      accessor: "netAmount",
      align: "end",
      width: "160px",
      cell: (row) => (
        <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
          {row.netAmount}
        </P>
      ),
    },
    {
      key: "paidAtLabel",
      th: "Tanggal Bayar",
      accessor: "paidAtLabel",
      width: "140px",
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
          colorPalette={row.status === "paid" ? "green" : "orange"}
        >
          {row.status === "paid" ? "Dibayar" : "Diproses"}
        </Badge>
      ),
    },
  ];

const REIMBURSEMENT_COLUMNS: DataViewTableColumn<EmployeeReimbursementItem>[] =
  [
    {
      key: "dateLabel",
      th: "Tanggal",
      accessor: "dateLabel",
      sortable: true,
      width: "130px",
    },
    {
      key: "title",
      th: "Judul Klaim / SPPD",
      accessor: "title",
      width: "minmax(200px, 1fr)",
      cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
    },
    {
      key: "category",
      th: "Kategori",
      accessor: "category",
      width: "130px",
      cell: (row) => (
        <Badge variant={"subtle"} colorPalette={"neutral"}>
          {row.category}
        </Badge>
      ),
    },
    {
      key: "amountLabel",
      th: "Nominal",
      accessor: "amountLabel",
      align: "end",
      width: "140px",
    },
    {
      key: "receiptFile",
      th: "Lampiran",
      accessor: "receiptFile",
      width: "160px",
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
          colorPalette={
            row.status === "approved"
              ? "green"
              : row.status === "rejected"
                ? "red"
                : "orange"
          }
        >
          {row.status === "approved"
            ? "Dicairkan"
            : row.status === "rejected"
              ? "Ditolak"
              : "Menunggu"}
        </Badge>
      ),
    },
  ];

const LOAN_COLUMNS: DataViewTableColumn<EmployeeLoanItem>[] = [
  {
    key: "title",
    th: "Keterangan",
    accessor: "title",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "principalLabel",
    th: "Total Pinjaman",
    accessor: "principalLabel",
    align: "end",
    width: "150px",
  },
  {
    key: "monthlyLabel",
    th: "Cicilan / Bln",
    accessor: "monthlyLabel",
    align: "end",
    width: "140px",
  },
  {
    key: "progress",
    th: "Tenor",
    width: "120px",
    cell: (row) => `${row.paidInstallments} / ${row.totalInstallments} bln`,
  },
  {
    key: "remainingLabel",
    th: "Sisa",
    accessor: "remainingLabel",
    align: "end",
    width: "140px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.status === "paid" ? "green" : "orange"}
      >
        {row.status === "paid" ? "Lunas" : "Berjalan"}
      </Badge>
    ),
  },
];

export const PayrollSubmenuView = (props: PayrollSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Derived Values
  const historyItems = data.history ?? [];

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <Button
            primary={true}
            w={"full"}
            onClick={() => {
              exportRowsToCsv(
                ["Komponen", "Tipe", "Nominal"],
                data.lines.map((line) => [line.label, line.kind, line.amount]),
                `slip-${employee.name.toLowerCase().replace(/\s+/g, "-")}.csv`,
              );
              toast.success("Slip gaji CSV berhasil diunduh.");
            }}
          >
            <AppIcon icon={DownloadSimpleIcon} />
            {"Unduh Slip Gaji (CSV)"}
          </Button>

          <SubmenuHistoryModal
            modalKey={`emp-payroll-history-${employee.id}`}
            title={"Riwayat Slip Gaji"}
            subtitle={employee.name}
            data={historyItems}
            columns={PAYROLL_HISTORY_COLUMNS}
            searchPlaceholder={"Cari periode, tanggal bayar..."}
            searchAccessor={(row) =>
              `${row.periodLabel} ${row.paidAtLabel} ${row.netAmount}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Slip Gaji"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={`Take Home Pay • ${data.periodLabel}`}>
        <VStack
          gap={2}
          px={3}
          py={3}
          bg={"bg.subtle"}
          rounded={radii.component}
        >
          <MaskedText
            value={data.netAmount}
            maskLength={14}
            defaultVisible={false}
          />

          <P fontSize={"sm"} color={"fg.subtle"}>
            {`Bruto ${data.grossAmount} • Potongan ${data.deductionAmount} • Bayar ${data.paidAtLabel}`}
          </P>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Rincian Komponen Slip Gaji"}>
        {data.lines.map((line, idx) => (
          <Fragment key={line.label}>
            {idx > 0 && <Separator />}

            <HStack justify={"space-between"} px={3} py={3} gap={3}>
              <P color={"fg.muted"}>{line.label}</P>

              <P
                fontWeight={"medium"}
                fontVariantNumeric={"tabular-nums"}
                color={line.kind === "deduction" ? "red.fg" : undefined}
              >
                {line.amount}
              </P>
            </HStack>
          </Fragment>
        ))}
      </SubmenuSection>

      <SubmenuSection title={"Riwayat Slip Gaji"}>
        <VStack gap={2} w={"full"}>
          {historyItems.slice(0, 3).map((item) => (
            <SubmenuListItem
              key={item.id}
              title={item.periodLabel}
              meta={`Dibayar ${item.paidAtLabel} • ${item.netAmount}`}
              right={
                <Badge
                  variant={"subtle"}
                  colorPalette={item.status === "paid" ? "green" : "orange"}
                >
                  {item.status === "paid" ? "Dibayar" : "Diproses"}
                </Badge>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>

      <DetailSectionCard
        title={"Pajak, BPJS & Rekening"}
        fields={[
          {
            label: "Bank Payroll",
            value: `${data.bankLabel} • ${data.bankAccount}`,
            mono: true,
            copyable: true,
          },
          { label: "Status PTKP", value: data.ptkpCode },
          {
            label: "NPWP / NIK Pajak",
            value: data.npwp,
            mono: true,
            copyable: true,
          },
          {
            label: "BPJS Kesehatan",
            value: data.bpjsKesehatan,
            mono: true,
            copyable: true,
          },
          {
            label: "BPJS Ketenagakerjaan",
            value: data.bpjsKetenagakerjaan,
            mono: true,
            copyable: true,
          },
        ]}
      />
    </SubmenuPanelLayout>
  );
};

export const DocumentsSubmenuView = (props: DocumentsSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const modalKey = `emp-doc-upload-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const pct = Math.round((data.mandatoryCompleted / data.mandatoryTotal) * 100);
  const pendingCount = data.items.filter(
    (item) => item.status === "pending_verification",
  ).length;

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Unggah Dokumen Karyawan"}
            fields={DOC_FORM_FIELDS}
            isSubmitting={mutations.addDocument.isPending}
            onSubmitValues={async (v) => {
              await mutations.addDocument.mutateAsync({
                slotName: String(v.slotName),
                fileName: String(v.fileName),
                isMandatory: Boolean(v.isMandatory),
                note: String(v.note || ""),
              });
              toast.success("Dokumen berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={UploadSimpleIcon} />
              {"Unggah Dokumen"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-doc-history-${employee.id}`}
            title={"Arsip Berkas & Kontrak"}
            subtitle={employee.name}
            data={data.items}
            columns={DOCUMENT_COLUMNS}
            searchPlaceholder={"Cari jenis dokumen, nama file..."}
            searchAccessor={(row) =>
              `${row.slotName} ${row.fileName} ${row.updatedBy}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Dokumen"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Kelengkapan Dokumen Wajib"}>
        <VStack gap={2} w={"full"}>
          {pendingCount > 0 && (
            <Alert.Root status={"warning"}>
              <Alert.Indicator />

              <Alert.Content>
                <Alert.Title>{`${pendingCount} Dokumen Menunggu Verifikasi`}</Alert.Title>

                <Alert.Description>
                  {"Periksa kesesuaian berkas terbaru sebelum menyetujui."}
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}

          <VStack
            gap={3}
            px={3}
            py={3}
            bg={"bg.subtle"}
            rounded={radii.component}
          >
            <HStack justify={"space-between"} align={"center"}>
              <P
                fontWeight={"semibold"}
              >{`${data.mandatoryCompleted} / ${data.mandatoryTotal} lengkap`}</P>

              <Badge
                variant={"subtle"}
                colorPalette={pct === 100 ? "green" : "orange"}
              >
                {`${pct}%`}
              </Badge>
            </HStack>

            <Progress.Root
              value={pct}
              colorPalette={pct === 100 ? "green" : "orange"}
            >
              <Progress.Track>
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </VStack>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Arsip Berkas & Kontrak"}>
        <VStack gap={2} w={"full"}>
          {[...data.items]
            .sort((a, b) => {
              const aPending = a.status === "pending_verification" ? 0 : 1;
              const bPending = b.status === "pending_verification" ? 0 : 1;
              return aPending - bPending;
            })
            .slice(0, 4)
            .map((doc) => (
              <VStack
                key={doc.id}
                gap={2}
                px={3}
                py={3}
                w={"full"}
                bg={"bg.body"}
                border={"1px solid"}
                borderColor={"border.subtle"}
                rounded={radii.component}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <P fontSize={"sm"} fontWeight={"medium"}>
                    {doc.slotName}
                  </P>

                  <Badge
                    variant={"subtle"}
                    colorPalette={
                      doc.status === "verified"
                        ? "green"
                        : doc.status === "pending_verification"
                          ? "orange"
                          : "red"
                    }
                  >
                    {doc.status === "verified"
                      ? "Terverifikasi"
                      : doc.status === "pending_verification"
                        ? "Perlu Verifikasi"
                        : doc.status === "missing"
                          ? "Belum Ada"
                          : "Ditolak"}
                  </Badge>
                </HStack>

                {doc.status !== "missing" && (
                  <FileItem
                    name={doc.fileName}
                    mimeType={doc.mimeType}
                    sizeLabel={doc.sizeLabel}
                    bg={"bg.subtle"}
                    border={"none"}
                  />
                )}

                {doc.status === "pending_verification" && (
                  <VerificationActionModal
                    modalKey={`emp-doc-verify-${employee.id}-${doc.id}`}
                    title={"Verifikasi Dokumen"}
                    description={`${doc.slotName} • ${doc.fileName}`}
                    isSubmitting={mutations.verifyDocument.isPending}
                    onConfirm={async (decision) => {
                      await mutations.verifyDocument.mutateAsync({
                        docId: doc.id,
                        status:
                          decision === "approve" ? "verified" : "rejected",
                      });
                      toast.success(
                        decision === "approve"
                          ? `${doc.slotName} diverifikasi.`
                          : `${doc.slotName} ditolak.`,
                      );
                    }}
                  >
                    <Button variant={"outline"} colorPalette={"green"}>
                      <AppIcon icon={SealCheckIcon} />
                      {"Verifikasi"}
                    </Button>
                  </VerificationActionModal>
                )}
              </VStack>
            ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const ReimbursementsSubmenuView = (
  props: ReimbursementsSubmenuViewProps,
) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-reimb-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const pendingCount = items.filter((item) => item.status === "pending").length;

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Catat Klaim / SPPD"}
            fields={REIMB_FORM_FIELDS}
            isSubmitting={mutations.addReimbursement.isPending}
            onSubmitValues={async (v) => {
              await mutations.addReimbursement.mutateAsync({
                title: String(v.title),
                category: String(v.category) as
                  "Medis" | "Operasional" | "SPPD",
                dateLabel: String(v.dateLabel),
                amountLabel: String(v.amountLabel),
                receiptFile: String(v.receiptFile),
              });
              toast.success("Klaim berhasil dicatat.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Catat Klaim"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-reimb-history-${employee.id}`}
            title={"Riwayat Klaim & SPPD"}
            subtitle={employee.name}
            data={items}
            columns={REIMBURSEMENT_COLUMNS}
            searchPlaceholder={"Cari judul, kategori, lampiran..."}
            searchAccessor={(row) =>
              `${row.title} ${row.category} ${row.receiptFile} ${row.dateLabel}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Klaim & SPPD"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Riwayat Klaim & SPPD"}>
        <VStack gap={2} w={"full"}>
          <SimpleGrid columns={2} gap={2} w={"full"}>
            <SubmenuMetricTile
              label={"Total Klaim"}
              value={`${items.length} item`}
            />

            <SubmenuMetricTile
              label={"Menunggu Proses"}
              value={String(pendingCount)}
              colorPalette={pendingCount > 0 ? "orange" : "green"}
            />
          </SimpleGrid>

          <VStack gap={2} w={"full"}>
            {[...items]
              .sort((a, b) => {
                const aPending = a.status === "pending" ? 0 : 1;
                const bPending = b.status === "pending" ? 0 : 1;
                return aPending - bPending;
              })
              .slice(0, 4)
              .map((item) => (
                <SubmenuListItem
                  key={item.id}
                  title={item.title}
                  meta={`${item.category} • ${item.dateLabel}`}
                  description={
                    <P
                      fontWeight={"semibold"}
                      fontVariantNumeric={"tabular-nums"}
                    >
                      {item.amountLabel}
                    </P>
                  }
                  right={
                    <Badge
                      variant={"subtle"}
                      colorPalette={
                        item.status === "approved"
                          ? "green"
                          : item.status === "rejected"
                            ? "red"
                            : "orange"
                      }
                    >
                      {item.status === "approved"
                        ? "Dicairkan"
                        : item.status === "rejected"
                          ? "Ditolak"
                          : "Menunggu"}
                    </Badge>
                  }
                  actions={
                    item.status === "pending" && (
                      <VerificationActionModal
                        modalKey={`emp-reimb-verify-${employee.id}-${item.id}`}
                        title={"Verifikasi Klaim / SPPD"}
                        approveLabel={"Setujui"}
                        description={`${item.title} • ${item.amountLabel}`}
                        isSubmitting={mutations.decideReimbursement.isPending}
                        onConfirm={async (decision) => {
                          await mutations.decideReimbursement.mutateAsync({
                            id: item.id,
                            status:
                              decision === "approve" ? "approved" : "rejected",
                          });
                          if (decision === "approve") {
                            toast.success("Klaim disetujui.");
                          } else {
                            toast.info("Klaim ditolak.");
                          }
                        }}
                      >
                        <Button variant={"outline"} colorPalette={"green"}>
                          <AppIcon icon={SealCheckIcon} />
                          {"Verifikasi"}
                        </Button>
                      </VerificationActionModal>
                    )
                  }
                />
              ))}
          </VStack>
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};

export const LoansSubmenuView = (props: LoansSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-loan-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Tambah Kas Bon / Pinjaman"}
            fields={LOAN_FORM_FIELDS}
            isSubmitting={mutations.addLoan.isPending}
            onSubmitValues={async (v) => {
              await mutations.addLoan.mutateAsync({
                title: String(v.title),
                principalLabel: String(v.principalLabel),
                monthlyLabel: String(v.monthlyLabel),
                totalInstallments: Number(v.totalInstallments),
                remainingLabel: String(v.principalLabel),
              });
              toast.success("Kas bon baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Kas Bon"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-loan-history-${employee.id}`}
            title={"Riwayat Kas Bon & Pinjaman"}
            subtitle={employee.name}
            data={items}
            columns={LOAN_COLUMNS}
            searchPlaceholder={"Cari keterangan pinjaman..."}
            searchAccessor={(row) => `${row.title} ${row.principalLabel}`}
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Pinjaman"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Pinjaman & Potongan Aktif"}>
        <VStack gap={2} w={"full"}>
          {[...items]
            .sort((a, b) => {
              const aActive = a.status === "active" ? 0 : 1;
              const bActive = b.status === "active" ? 0 : 1;
              return aActive - bActive;
            })
            .slice(0, 4)
            .map((loan) => {
              const pct = Math.round(
                (loan.paidInstallments / loan.totalInstallments) * 100,
              );
              return (
                <SubmenuListItem
                  key={loan.id}
                  title={loan.title}
                  meta={`Pokok ${loan.principalLabel} • Cicilan ${loan.monthlyLabel}/bln`}
                  right={
                    <Badge
                      variant={"subtle"}
                      colorPalette={loan.status === "paid" ? "green" : "orange"}
                    >
                      {loan.status === "paid" ? "Lunas" : "Berjalan"}
                    </Badge>
                  }
                  actions={
                    <VStack gap={2} w={"full"}>
                      <Progress.Root
                        value={pct}
                        colorPalette={
                          loan.status === "paid" ? "green" : "orange"
                        }
                      >
                        <Progress.Track>
                          <Progress.Range />
                        </Progress.Track>
                      </Progress.Root>

                      <HStack
                        justify={"space-between"}
                        align={"center"}
                        gap={2}
                      >
                        <P fontSize={"sm"} color={"fg.subtle"}>
                          {`${loan.paidInstallments} / ${loan.totalInstallments} bulan • Sisa ${loan.remainingLabel}`}
                        </P>

                        {loan.status === "active" && (
                          <Button
                            variant={"outline"}
                            loading={mutations.payLoanInstallment.isPending}
                            onClick={async () => {
                              await mutations.payLoanInstallment.mutateAsync(
                                loan.id,
                              );
                              toast.success("1 cicilan berhasil dicatat.");
                            }}
                          >
                            {"Catat Cicilan"}
                          </Button>
                        )}
                      </HStack>
                    </VStack>
                  }
                />
              );
            })}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
