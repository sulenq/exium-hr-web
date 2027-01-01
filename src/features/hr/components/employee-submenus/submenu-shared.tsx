// src/features/hr/components/employee-submenus/submenu-shared.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type {
  SubmenuMetricTileProps,
  SubmenuPanelLayoutProps,
  SubmenuSectionProps,
} from "@/features/hr/types/employee-submenus.type";

/**
 * Shared ContextPanel body + sticky footer frame for Employee Detail submenus.
 */
export const SubmenuPanelLayout = (props: SubmenuPanelLayoutProps) => {
  // Props
  const { employee, menu, footer, children } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <>
      <ContextPanel.Body pl={{ base: 4, md: 0 }} pr={4} pt={2} pb={0}>
        <VStack gap={4} w={"full"}>
          <HStack
            gap={3}
            p={4}
            align={"center"}
            w={"full"}
            bg={"bg.body"}
            rounded={radii.container}
          >
            <Center
              boxSize={"40px"}
              rounded={"full"}
              bg={`${menu.colorPalette}.subtle`}
              color={`${menu.colorPalette}.fg`}
              flexShrink={0}
            >
              <AppIcon icon={menu.icon} />
            </Center>

            <VStack flex={1} minW={0} gap={1}>
              <P fontWeight={"medium"} lineClamp={1}>
                {employee.name}
              </P>

              <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                {`${employee.nip} • ${employee.department}`}
              </P>
            </VStack>
          </HStack>

          {children}
        </VStack>
      </ContextPanel.Body>

      {footer && (
        <ContextPanel.Footer
          borderTop={"none"}
          pl={{ base: 4, md: 0 }}
          pr={4}
          pt={4}
          pb={0}
        >
          {footer}
        </ContextPanel.Footer>
      )}
    </>
  );
};

/**
 * Settings-style section wrapper: muted semibold single-line title outside card,
 * uniform rounded `bg.body` container below.
 */
export const SubmenuSection = (props: SubmenuSectionProps) => {
  // Props
  const { title, action, children } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <Container.Root gap={2}>
      <HStack
        px={4}
        gap={2}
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

      <Container.Body p={0} bg={"bg.body"} rounded={radii.container}>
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
    <VStack gap={1} p={4} rounded={radii.container} bg={"bg.body"}>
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
