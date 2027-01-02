// src/features/hr/components/employee-submenus/family/family-emergency-item.tsx

import { IconButton } from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { FamilyEmergencyItemProps } from "@/features/hr/types/employee-submenu-items.type";
import { PhoneCallIcon } from "@phosphor-icons/react";

export const FamilyEmergencyItem = (props: FamilyEmergencyItemProps) => {
  // Props
  const { contact } = props;

  return (
    <EmployeeDetailSubmenuListItem
      title={
        <HStack gap={2} align={"center"} flexWrap={"wrap"}>
          <P>{contact.name}</P>

          <StatusLabel colorPalette={"red"}>{contact.relation}</StatusLabel>
        </HStack>
      }
      meta={
        contact.phone && (
          <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
            {contact.phone}
          </P>
        )
      }
      right={
        contact.phone && (
          <HStack gap={1} flexShrink={0}>
            <ClipboardButton
              value={contact.phone}
              aria-label={`Salin nomor darurat ${contact.name}`}
            />

            <IconButton
              asChild={true}
              variant={"outline"}
              colorPalette={"green"}
              aria-label={`Hubungi ${contact.name}`}
            >
              <a href={`tel:${contact.phone.replace(/\s|-/g, "")}`}>
                <AppIcon icon={PhoneCallIcon} />
              </a>
            </IconButton>
          </HStack>
        )
      }
    />
  );
};
