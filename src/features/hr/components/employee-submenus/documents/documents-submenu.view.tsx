// src/features/hr/components/employee-submenus/documents/documents-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { FileItem } from "@/design-system/components/data-display/file-item/file-item";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  DocumentsSubmenuViewProps,
  EmployeeDocumentItem,
} from "@/features/hr/types/employee-submenus.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { UploadSimpleIcon } from "@phosphor-icons/react";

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

            <SegmentedProgress
              value={data.mandatoryCompleted}
              max={data.mandatoryTotal}
              colorPalette={pct === 100 ? "green" : "orange"}
            />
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
                  <VerificationTrigger
                    modalKey={`emp-doc-verify-${employee.id}-${doc.id}`}
                    title={"Verifikasi Dokumen"}
                    description={`${doc.slotName} • ${doc.fileName}`}
                    isSubmitting={mutations.verifyDocument.isPending}
                    onConfirm={async (decision) => {
                      await mutations.verifyDocument.mutateAsync({
                        docId: doc.id,
                        decision,
                        label: doc.slotName,
                      });
                    }}
                  />
                )}
              </VStack>
            ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
