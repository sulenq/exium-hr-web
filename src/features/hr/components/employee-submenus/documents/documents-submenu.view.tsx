// src/features/hr/components/employee-submenus/documents/documents-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { DocumentItem } from "@/features/hr/components/employee-submenus/documents/document-item";
import { DocumentsOverview } from "@/features/hr/components/employee-submenus/documents/documents-overview";
import {
  DOCUMENT_COLUMNS,
  DOC_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/documents/documents.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type { DocumentsSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { UploadSimpleIcon } from "@phosphor-icons/react";

export const DocumentsSubmenuView = (props: DocumentsSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const modalKey = `emp-doc-upload-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  // Derived Values
  const pendingCount = data.items.filter(
    (item) => item.status === "pending_verification",
  ).length;
  const recentDocs = [...data.items]
    .sort((a, b) => {
      const aPending = a.status === "pending_verification" ? 0 : 1;
      const bPending = b.status === "pending_verification" ? 0 : 1;
      return aPending - bPending;
    })
    .slice(0, 4);

  return (
    <EmployeeDetailSubmenuPanelLayout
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
      <VStack gap={3} p={4} w={"full"}>
        {pendingCount > 0 && (
          <Alert.Root status={"warning"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{`${pendingCount} dokumen menunggu verifikasi`}</Alert.Title>
            </Alert.Content>
          </Alert.Root>
        )}

        <DocumentsOverview data={data} />
      </VStack>

      <EmployeeDetailSubmenuSection title={"Arsip Berkas & Kontrak"}>
        <VStack gap={2} w={"full"}>
          {recentDocs.map((doc) => (
            <DocumentItem
              key={doc.id}
              employeeId={employee.id}
              doc={doc}
              isSubmitting={mutations.verifyDocument.isPending}
              onVerify={async (decision) => {
                await mutations.verifyDocument.mutateAsync({
                  docId: doc.id,
                  decision,
                  label: doc.slotName,
                });
              }}
            />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
