// src/features/hr/components/hr.employee-user-cell.tsx

import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { useContextPanelDisclosure } from "@/design-system/components/overlay/hooks/use-context-panel-disclosure";
import { Tooltip } from "@/design-system/components/overlay/tooltip/tooltip";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type { HrEmployeeUserCellProps } from "@/features/hr/types/hr-employee-user-cell.type";

/**
 * Closed user card cell for HR data tables.
 * Clicking the avatar opens the global Employee Detail ContextPanel via URL state (?panel=employee.<id>).
 */
export const HrEmployeeUserCell = (props: HrEmployeeUserCellProps) => {
  // Props
  const { employeeId, name, subtitle, colorPalette: paletteProp } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Hooks
  const { open: openEmployeePanel } = useContextPanelDisclosure({
    panelKey: "employee",
  });

  // Derived Values
  const colorPalette = paletteProp ?? themeColorPalette;
  const canOpenDetail = Boolean(employeeId);

  const avatarNode = (
    <Avatar
      name={name}
      size={"sm"}
      colorPalette={colorPalette}
      flexShrink={0}
    />
  );

  return (
    <HStack gap={3} align={"center"} minW={0}>
      {canOpenDetail && (
        <Tooltip content={`Lihat detail ${name}`}>
          <Box
            as={"button"}
            aria-label={`Lihat detail ${name}`}
            display={"inline-flex"}
            flexShrink={0}
            rounded={"full"}
            cursor={"pointer"}
            transition={"transform 120ms ease, box-shadow 120ms ease"}
            _hover={{
              transform: "scale(1.06)",
              boxShadow: `0 0 0 2px var(--chakra-colors-${colorPalette}-subtle)`,
            }}
            _active={{ transform: "scale(0.96)" }}
            onClick={(e) => {
              e.stopPropagation();
              openEmployeePanel(employeeId!);
            }}
          >
            {avatarNode}
          </Box>
        </Tooltip>
      )}

      {!canOpenDetail && avatarNode}

      <VStack minW={0}>
        <P fontWeight={"medium"} lineClamp={1}>
          {name}
        </P>

        {subtitle && (
          <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
            {subtitle}
          </P>
        )}
      </VStack>
    </HStack>
  );
};

