// src/features/hr/components/employee-select/employee-select.row.tsx

import { CheckIndicator } from "@/design-system/components/input/check-indicator/check-indicator";
import { RadioIndicator } from "@/design-system/components/input/radio-indicator/radio-indicator";
import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type { EmployeeSelectRowProps } from "@/features/hr/types/employee-select.type";
import {
  CLICKY_STYLE_PROPS,
  applyClickyScale,
} from "@/shared/constants/styles";

export const EmployeeSelectRow = (props: EmployeeSelectRowProps) => {
  // Props
  const { employee, mode, isSelected, disabled = false, onSelect } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);
  const radii = useThemeStore((s) => s.theme.radii);

  // Derived Values
  const roleLine = [employee.role, employee.department]
    .filter(Boolean)
    .join(" · ");
  const metaLine = [employee.nip, employee.branch].filter(Boolean).join(" · ");
  const isInactiveRow = disabled && !isSelected;

  return (
    <Box
      as={"button"}
      role={"option"}
      aria-selected={isSelected}
      aria-disabled={isInactiveRow || undefined}
      display={"flex"}
      alignItems={"center"}
      w={"full"}
      px={2}
      py={2.5}
      rounded={radii.component}
      textAlign={"start"}
      bg={isSelected ? `${themeColorPalette}.subtle/60` : "transparent"}
      _hover={
        isInactiveRow
          ? undefined
          : {
              bg: isSelected ? `${themeColorPalette}.subtle/85` : "bg.subtle",
            }
      }
      _focusVisible={{
        outline: "2px solid",
        outlineColor: `${themeColorPalette}.focusRing`,
        outlineOffset: "-2px",
      }}
      cursor={isInactiveRow ? "not-allowed" : "pointer"}
      opacity={isInactiveRow ? 0.5 : 1}
      {...CLICKY_STYLE_PROPS}
      transition={`${CLICKY_STYLE_PROPS.transition}, background-color 140ms ease, opacity 140ms ease`}
      onPointerDown={(e) => {
        if (!isInactiveRow) {
          applyClickyScale(e.currentTarget);
        }
      }}
      onClick={() => {
        if (!isInactiveRow) {
          onSelect(employee);
        }
      }}
      {...({ type: "button", disabled: isInactiveRow } as Record<
        string,
        unknown
      >)}
    >
      <HStack gap={3} align={"center"} w={"full"} minW={0}>
        <Avatar
          name={employee.name}
          size={"sm"}
          colorPalette={themeColorPalette}
          flexShrink={0}
        />

        <VStack flex={1} minW={0} gap={0.5}>
          <HStack gap={2} align={"center"} minW={0}>
            <P
              fontWeight={isSelected ? "semibold" : "medium"}
              lineClamp={1}
              minW={0}
            >
              {employee.name}
            </P>

            <Badge
              variant={"subtle"}
              colorPalette={employee.colorPalette || "neutral"}
              flexShrink={0}
            >
              {employee.statusLabel}
            </Badge>
          </HStack>

          <HStack
            gap={2}
            justify={"space-between"}
            align={"center"}
            minW={0}
            w={"full"}
          >
            <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1} minW={0}>
              {roleLine}
            </P>

            {metaLine && (
              <P
                fontSize={"xs"}
                color={"fg.muted"}
                lineClamp={1}
                flexShrink={0}
              >
                {metaLine}
              </P>
            )}
          </HStack>
        </VStack>

        {mode === "multiple" && <CheckIndicator checked={isSelected} />}

        {mode === "single" && <RadioIndicator checked={isSelected} />}
      </HStack>
    </Box>
  );
};
