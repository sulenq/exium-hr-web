// src/features/hr/components/employee-submenus/submenu-finance.views.tsx

import { Button } from "@/design-system/components/button/button/button";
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
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  SubmenuMetricTile,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  EmployeeDocumentsData,
  EmployeeLoanItem,
  EmployeePayrollData,
  EmployeeReimbursementItem,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import {
  CheckIcon,
  DownloadSimpleIcon,
  PlusIcon,
  UploadSimpleIcon,
  XIcon,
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

export const PayrollSubmenuView = (props: {
  employeeName: string;
  data: EmployeePayrollData;
}) => {
  // Props
  const { employeeName, data } = props;

  return (
    <VStack gap={4} w={"full"}>
      <SubmenuSection title={`Take Home Pay • ${data.periodLabel}`}>
        <VStack gap={2} p={4}>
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

            <HStack justify={"space-between"} px={4} py={3} gap={3}>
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

      <Button
        variant={"outline"}
        w={"full"}
        onClick={() => {
          exportRowsToCsv(
            ["Komponen", "Tipe", "Nominal"],
            data.lines.map((line) => [line.label, line.kind, line.amount]),
            `slip-${employeeName.toLowerCase().replace(/\s+/g, "-")}.csv`,
          );
          toast.success("Slip gaji CSV berhasil diunduh.");
        }}
      >
        <AppIcon icon={DownloadSimpleIcon} />
        {"Unduh Slip Gaji (CSV)"}
      </Button>
    </VStack>
  );
};

export const DocumentsSubmenuView = (props: {
  employeeId: string;
  data: EmployeeDocumentsData;
}) => {
  // Props
  const { employeeId, data } = props;

  // Hooks
  const modalKey = `emp-doc-upload-${employeeId}`;
  const addModal = usePopDisclosure({ modalKey });
  const mutations = useEmployeeSubmenuMutations(employeeId);

  // Derived Values
  const pct = Math.round((data.mandatoryCompleted / data.mandatoryTotal) * 100);
  const pendingCount = data.items.filter(
    (item) => item.status === "pending_verification",
  ).length;

  return (
    <VStack gap={4} w={"full"}>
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

      <SubmenuSection title={"Kelengkapan Dokumen Wajib"}>
        <VStack gap={3} p={4}>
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
      </SubmenuSection>

      <SubmenuSection
        title={"Arsip Berkas & Kontrak"}
        action={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => addModal.open()}
          >
            <AppIcon icon={UploadSimpleIcon} />
            {"Unggah"}
          </Button>
        }
      >
        <VStack gap={3} p={3}>
          {data.items.map((doc) => (
            <VStack key={doc.id} gap={2} w={"full"}>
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
                  border={"none"}
                />
              )}

              {doc.status === "pending_verification" && (
                <HStack gap={2}>
                  <Button
                    variant={"outline"}
                    colorPalette={"green"}
                    loading={mutations.verifyDocument.isPending}
                    onClick={async () => {
                      await mutations.verifyDocument.mutateAsync({
                        docId: doc.id,
                        status: "verified",
                      });
                      toast.success(`${doc.slotName} diverifikasi.`);
                    }}
                  >
                    <AppIcon icon={CheckIcon} />
                    {"Verifikasi"}
                  </Button>

                  <Button
                    variant={"outline"}
                    colorPalette={"red"}
                    loading={mutations.verifyDocument.isPending}
                    onClick={async () => {
                      await mutations.verifyDocument.mutateAsync({
                        docId: doc.id,
                        status: "rejected",
                      });
                      toast.info(`${doc.slotName} ditolak.`);
                    }}
                  >
                    <AppIcon icon={XIcon} />
                    {"Tolak"}
                  </Button>
                </HStack>
              )}
            </VStack>
          ))}
        </VStack>
      </SubmenuSection>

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
      />
    </VStack>
  );
};

export const ReimbursementsSubmenuView = (props: {
  employeeId: string;
  items: EmployeeReimbursementItem[];
}) => {
  // Props
  const { employeeId, items } = props;

  // Hooks
  const modalKey = `emp-reimb-create-${employeeId}`;
  const addModal = usePopDisclosure({ modalKey });
  const mutations = useEmployeeSubmenuMutations(employeeId);

  // Derived Values
  const pendingCount = items.filter((item) => item.status === "pending").length;

  return (
    <VStack gap={4} w={"full"}>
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

      <SubmenuSection
        title={"Riwayat Klaim & SPPD"}
        action={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => addModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Catat Klaim"}
          </Button>
        }
      >
        {items.map((item, idx) => (
          <Fragment key={item.id}>
            {idx > 0 && <Separator />}

            <VStack gap={3} px={4} py={3}>
              <HStack justify={"space-between"} align={"start"} gap={2}>
                <VStack flex={1} minW={0} gap={1}>
                  <P fontWeight={"medium"}>{item.title}</P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`${item.category} • ${item.dateLabel}`}
                  </P>

                  <P
                    fontWeight={"semibold"}
                    fontVariantNumeric={"tabular-nums"}
                  >
                    {item.amountLabel}
                  </P>
                </VStack>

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
              </HStack>

              {item.status === "pending" && (
                <HStack gap={2}>
                  <Button
                    variant={"outline"}
                    colorPalette={"green"}
                    onClick={async () => {
                      await mutations.decideReimbursement.mutateAsync({
                        id: item.id,
                        status: "approved",
                      });
                      toast.success("Klaim disetujui.");
                    }}
                  >
                    <AppIcon icon={CheckIcon} />
                    {"Setujui"}
                  </Button>

                  <Button
                    variant={"outline"}
                    colorPalette={"red"}
                    onClick={async () => {
                      await mutations.decideReimbursement.mutateAsync({
                        id: item.id,
                        status: "rejected",
                      });
                      toast.info("Klaim ditolak.");
                    }}
                  >
                    <AppIcon icon={XIcon} />
                    {"Tolak"}
                  </Button>
                </HStack>
              )}
            </VStack>
          </Fragment>
        ))}
      </SubmenuSection>

      <MasterFormModal
        modalKey={modalKey}
        title={"Catat Klaim / SPPD"}
        fields={REIMB_FORM_FIELDS}
        isSubmitting={mutations.addReimbursement.isPending}
        onSubmitValues={async (v) => {
          await mutations.addReimbursement.mutateAsync({
            title: String(v.title),
            category: String(v.category) as "Medis" | "Operasional" | "SPPD",
            dateLabel: String(v.dateLabel),
            amountLabel: String(v.amountLabel),
            receiptFile: String(v.receiptFile),
          });
          toast.success("Klaim berhasil dicatat.");
        }}
      />
    </VStack>
  );
};

export const LoansSubmenuView = (props: {
  employeeId: string;
  items: EmployeeLoanItem[];
}) => {
  // Props
  const { employeeId, items } = props;

  // Hooks
  const modalKey = `emp-loan-create-${employeeId}`;
  const addModal = usePopDisclosure({ modalKey });
  const mutations = useEmployeeSubmenuMutations(employeeId);

  return (
    <VStack gap={4} w={"full"}>
      <SubmenuSection
        title={"Pinjaman & Potongan Aktif"}
        action={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => addModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah"}
          </Button>
        }
      >
        {items.map((loan, idx) => {
          const pct = Math.round(
            (loan.paidInstallments / loan.totalInstallments) * 100,
          );
          return (
            <Fragment key={loan.id}>
              {idx > 0 && <Separator />}

              <VStack gap={3} p={4}>
                <HStack justify={"space-between"} align={"start"} gap={2}>
                  <VStack flex={1} minW={0} gap={1}>
                    <P fontWeight={"medium"}>{loan.title}</P>

                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {`Pokok ${loan.principalLabel} • Cicilan ${loan.monthlyLabel}/bln`}
                    </P>
                  </VStack>

                  <Badge
                    variant={"subtle"}
                    colorPalette={loan.status === "paid" ? "green" : "orange"}
                  >
                    {loan.status === "paid" ? "Lunas" : "Berjalan"}
                  </Badge>
                </HStack>

                <Progress.Root
                  value={pct}
                  colorPalette={loan.status === "paid" ? "green" : "orange"}
                >
                  <Progress.Track>
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>

                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`${loan.paidInstallments} / ${loan.totalInstallments} bulan • Sisa ${loan.remainingLabel}`}
                  </P>

                  {loan.status === "active" && (
                    <Button
                      variant={"outline"}
                      loading={mutations.payLoanInstallment.isPending}
                      onClick={async () => {
                        await mutations.payLoanInstallment.mutateAsync(loan.id);
                        toast.success("1 cicilan berhasil dicatat.");
                      }}
                    >
                      {"Catat Cicilan"}
                    </Button>
                  )}
                </HStack>
              </VStack>
            </Fragment>
          );
        })}
      </SubmenuSection>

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
      />
    </VStack>
  );
};
