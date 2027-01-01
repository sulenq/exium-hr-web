// src/features/hr/components/employee-submenus/submenu-shared.tsx

import { Box } from "@/design-system/components/layout/box/box";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrEmployeeIdentity } from "@/features/hr/components/hr.employee-identity";
import type {
  SubmenuListItemProps,
  SubmenuMetricTileProps,
  SubmenuPanelLayoutProps,
  SubmenuSectionProps,
} from "@/features/hr/types/employee-submenus.type";

/**
 * Shared ContextPanel body + sticky footer frame for Employee Detail submenus.
 */
export const SubmenuPanelLayout = (props: SubmenuPanelLayoutProps) => {
  // Props
  const { employee, footer, children } = props;

  return (
    <>
      <ContextPanel.Body p={0}>
        <VStack gap={6} w={"full"} pb={4}>
          <Box px={4} pt={4} w={"full"}>
            <HrEmployeeIdentity
              name={employee.name}
              subtitle={`${employee.nip} • ${employee.department}`}
            />
          </Box>

          {children}
        </VStack>
      </ContextPanel.Body>

      {footer && <ContextPanel.Footer>{footer}</ContextPanel.Footer>}
    </>
  );
};

/**
 * Clean flat section wrapper with muted semibold title.
 */
export const SubmenuSection = (props: SubmenuSectionProps) => {
  // Props
  const { title, action, children } = props;

  return (
    <Container.Root px={4} gap={2}>
      <HStack
        gap={2}
        px={3}
        align={"center"}
        justify={"space-between"}
        w={"full"}
      >
        <P
          fontSize={"sm"}
          fontWeight={"semibold"}
          color={"fg.muted"}
          lineClamp={1}
        >
          {title}
        </P>

        {action}
      </HStack>

      <Container.Body p={0} bg={"transparent"} rounded={"none"}>
        {children}
      </Container.Body>
    </Container.Root>
  );
};

export const SubmenuMetricTile = (props: SubmenuMetricTileProps) => {
  // Props
  const { label, value, colorPalette } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack
      gap={1}
      px={3}
      py={3}
      bg={"bg.subtle"}
      rounded={radii.component}
      minW={0}
    >
      <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
        {label}
      </P>

      <P
        fontWeight={"semibold"}
        fontVariantNumeric={"tabular-nums"}
        color={colorPalette ? `${colorPalette}.fg` : undefined}
        lineClamp={1}
      >
        {value}
      </P>
    </VStack>
  );
};

/**
 * Compact outlined card item for Employee Detail ContextPanel submenus.
 * Rendered inside `SubmenuSection` (px={4}); inner px={3} matches the section title.
 */
export const SubmenuListItem = (props: SubmenuListItemProps) => {
  // Props
  const { title, meta, description, right, actions } = props;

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
      <HStack justify={"space-between"} align={"start"} gap={3} w={"full"}>
        <VStack flex={1} minW={0} gap={1}>
          {typeof title === "string" ? (
            <P fontWeight={"medium"} lineClamp={2}>
              {title}
            </P>
          ) : (
            title
          )}

          {meta &&
            (typeof meta === "string" ? (
              <P fontSize={"sm"} color={"fg.subtle"} lineClamp={2}>
                {meta}
              </P>
            ) : (
              meta
            ))}

          {description &&
            (typeof description === "string" ? (
              <P fontSize={"sm"} color={"fg.muted"} lineClamp={2}>
                {description}
              </P>
            ) : (
              description
            ))}
        </VStack>

        {right && <Box flexShrink={0}>{right}</Box>}
      </HStack>

      {actions}
    </VStack>
  );
};
