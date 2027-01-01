// src/features/hr/components/employee-select/employee-select.row.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { CheckIndicator } from "@/design-system/components/input/check-indicator/check-indicator";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type { EmployeeSelectRowProps } from "@/features/hr/types/employee-select.type";
import { CheckIcon } from "@phosphor-icons/react";

export const EmployeeSelectRow = (props: EmployeeSelectRowProps) => {
  // Props
  const { employee, mode, isSelected, disabled = false, onSelect } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Derived Values
  const roleLine = [employee.role, employee.department]
    .filter(Boolean)
    .join(" · ");
  const metaLine = [employee.nip, employee.branch].filter(Boolean).join(" · ");
  const isInactiveRow = disabled && !isSelected;

  return (
    <Button
      role={"option"}
      aria-selected={isSelected}
      variant={isSelected ? "subtle" : "ghost"}
      w={"full"}
      minH={"40px"}
      h={"max"}
      px={3}
      py={2}
      gap={4}
      alignItems={"center"}
      justifyContent={"start"}
      disabled={isInactiveRow}
      onClick={() => {
        if (!isInactiveRow) {
          onSelect(employee);
        }
      }}
    >
      <HStack gap={3} align={"center"} flex={1} minW={0}>
        <Avatar
          name={employee.name}
          size={"sm"}
          colorPalette={themeColorPalette}
          flexShrink={0}
        />

        <VStack align={"start"} flex={1} minW={0} gap={0.5}>
          <HStack gap={2} align={"center"} minW={0}>
            <P
              fontWeight={isSelected ? "semibold" : "normal"}
              lineClamp={1}
              textAlign={"start"}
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
            gap={4}
            justify={"space-between"}
            align={"center"}
            minW={0}
            w={"full"}
          >
            <P
              fontSize={"xs"}
              color={"fg.subtle"}
              lineClamp={1}
              textAlign={"start"}
              minW={0}
            >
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
      </HStack>

      {mode === "multiple" && <CheckIndicator checked={isSelected} />}

      {mode === "single" && isSelected && (
        <AppIcon
          icon={CheckIcon}
          color={`${themeColorPalette}.fg`}
          mr={"-2px"}
        />
      )}
    </Button>
  );
};
