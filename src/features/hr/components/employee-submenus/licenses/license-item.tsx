// src/features/hr/components/employee-submenus/licenses/license-item.tsx

import { IconButton } from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { LicenseStatus } from "@/features/hr/components/employee-submenus/licenses/license-status";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { LicenseItemProps } from "@/features/hr/types/employee-submenu-items.type";
import { TrashIcon } from "@phosphor-icons/react";

export const LicenseItem = (props: LicenseItemProps) => {
  // Props
  const { item, isDeleting, onDelete } = props;

  return (
    <EmployeeDetailSubmenuListItem
      title={item.name}
      meta={`${item.issuer} • Berlaku s/d ${item.expiryLabel}`}
      right={<LicenseStatus status={item.status} />}
      actions={
        <HStack justify={"space-between"} align={"center"} gap={2}>
          <HStack gap={2} align={"center"} minW={0}>
            <P
              fontSize={"sm"}
              fontFamily={"mono"}
              color={"fg.muted"}
              lineClamp={1}
            >
              {item.licenseNumber}
            </P>

            <ClipboardButton
              value={item.licenseNumber}
              aria-label={`Salin nomor ${item.name}`}
            />
          </HStack>

          <IconButton
            variant={"ghost"}
            colorPalette={"red"}
            aria-label={`Hapus ${item.name}`}
            loading={isDeleting}
            onClick={onDelete}
          >
            <AppIcon icon={TrashIcon} />
          </IconButton>
        </HStack>
      }
    />
  );
};
