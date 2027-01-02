// src/features/hr/components/employee-submenus/documents/document-item.tsx

import { FileItem } from "@/design-system/components/data-display/file-item/file-item";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DocumentStatus } from "@/features/hr/components/employee-submenus/documents/document-status";
import type { DocumentItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const DocumentItem = (props: DocumentItemProps) => {
  // Props
  const { employeeId, doc, isSubmitting, onVerify } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack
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

        <DocumentStatus status={doc.status} />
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
          modalKey={`emp-doc-verify-${employeeId}-${doc.id}`}
          title={"Verifikasi Dokumen"}
          description={`${doc.slotName} • ${doc.fileName}`}
          isSubmitting={isSubmitting}
          onConfirm={onVerify}
        />
      )}
    </VStack>
  );
};
