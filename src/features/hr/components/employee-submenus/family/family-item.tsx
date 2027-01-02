// src/features/hr/components/employee-submenus/family/family-item.tsx

import { IconButton } from "@/design-system/components/button/button/button";
import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { FamilyItemProps } from "@/features/hr/types/employee-submenu-items.type";
import { TrashIcon } from "@phosphor-icons/react";

export const FamilyItem = (props: FamilyItemProps) => {
  // Props
  const { member, isDeleting, onDelete } = props;

  // Derived Values
  const metaText =
    [member.relation, member.occupation, member.phone]
      .filter(Boolean)
      .join(" • ") || "Tidak ada catatan tambahan";

  return (
    <EmployeeDetailSubmenuListItem
      title={
        <HStack gap={2} align={"center"} flexWrap={"wrap"}>
          <P fontWeight={"medium"}>{member.name}</P>

          {member.isBpjsCovered && (
            <StatusLabel colorPalette={"green"}>{"BPJS"}</StatusLabel>
          )}
        </HStack>
      }
      meta={metaText}
      right={
        <IconButton
          variant={"ghost"}
          colorPalette={"red"}
          aria-label={`Hapus ${member.name}`}
          loading={isDeleting}
          onClick={onDelete}
        >
          <AppIcon icon={TrashIcon} />
        </IconButton>
      }
    />
  );
};
