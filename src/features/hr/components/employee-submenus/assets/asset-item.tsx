// src/features/hr/components/employee-submenus/assets/asset-item.tsx

import { Button } from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { AssetStatus } from "@/features/hr/components/employee-submenus/assets/asset-status";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { AssetItemProps } from "@/features/hr/types/employee-submenu-items.type";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react";

export const AssetItem = (props: AssetItemProps) => {
  // Props
  const { asset, isUpdating, onToggleStatus } = props;

  return (
    <EmployeeDetailSubmenuListItem
      title={asset.name}
      meta={`SN: ${asset.serialNumber} • ${asset.handedOverAt}`}
      description={
        <P
          fontSize={"sm"}
          color={asset.condition === "Baik" ? "fg.muted" : "orange.fg"}
        >
          {`Kondisi: ${asset.condition}`}
        </P>
      }
      right={<AssetStatus status={asset.status} />}
      actions={
        <HStack justify={"space-between"} align={"center"} gap={2}>
          <HStack gap={2} align={"center"}>
            <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
              {asset.assetCode}
            </P>

            <ClipboardButton
              value={asset.assetCode}
              aria-label={`Salin kode aset ${asset.assetCode}`}
            />
          </HStack>

          <Button
            variant={"outline"}
            loading={isUpdating}
            onClick={onToggleStatus}
          >
            <AppIcon icon={ArrowsClockwiseIcon} />
            {asset.status === "assigned"
              ? "Tandai Dikembalikan"
              : "Serahkan Kembali"}
          </Button>
        </HStack>
      }
    />
  );
};
