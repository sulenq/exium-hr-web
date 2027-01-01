// src/features/hr/components/employee-select/employee-select.trigger.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { getInputPaddingConfig } from "@/design-system/components/input/utils/input-padding.utils";
import { Box } from "@/design-system/components/layout/box/box";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type { EmployeeSelectTriggerProps } from "@/features/hr/types/employee-select.type";
import { formatSelectedEmployeesSummary } from "@/features/hr/utils/employee-select.utils";
import {
  CLICKY_STYLE_PROPS,
  applyClickyScale,
} from "@/shared/constants/styles";
import { isEmptyArray } from "@/shared/utils/data/array";
import { CaretUpDownIcon, XCircleIcon } from "@phosphor-icons/react";
import { forwardRef } from "react";

const MAX_VISIBLE_AVATARS = 3;

export const EmployeeSelectTrigger = forwardRef<
  HTMLDivElement,
  EmployeeSelectTriggerProps
>(function EmployeeSelectTrigger(props, ref) {
  // Props
  const {
    selected,
    mode,
    placeholder,
    disabled,
    clearable,
    isLoading,
    size,
    variant,
    w,
    onClear,
    ...restProps
  } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);
  const radii = useThemeStore((s) => s.theme.radii);

  // Derived Values
  const padConfig = getInputPaddingConfig(size);
  const hasValue = !isEmptyArray(selected);
  const summaryLabel = formatSelectedEmployeesSummary(selected, mode);
  const visibleAvatars = selected.slice(0, MAX_VISIBLE_AVATARS);
  const triggerHeight = size === "sm" ? 8 : size === "lg" ? 12 : 10;
  const isDisabled = disabled || isLoading;
  const showClear = clearable && hasValue && !disabled && !isLoading;

  return (
    <Box
      ref={ref}
      as={"button"}
      pos={"relative"}
      display={"flex"}
      alignItems={"center"}
      justifyContent={"space-between"}
      w={w}
      minW={0}
      maxW={"full"}
      h={triggerHeight}
      pl={padConfig.space}
      pr={`${padConfig.endPaddingPx}px`}
      rounded={radii.component}
      border={variant === "outline" ? "1px solid" : undefined}
      borderColor={variant === "outline" ? "border" : undefined}
      bg={"transparent"}
      _hover={
        variant === "ghost"
          ? { bg: "bg.subtle" }
          : { borderColor: "border.emphasized" }
      }
      cursor={isDisabled ? "not-allowed" : "pointer"}
      opacity={disabled ? 0.5 : 1}
      textAlign={"start"}
      aria-disabled={isDisabled || undefined}
      {...CLICKY_STYLE_PROPS}
      {...restProps}
      onPointerDown={(e) => {
        if (!isDisabled) {
          applyClickyScale(e.currentTarget);
        }
      }}
      {...({ type: "button" } as Record<string, unknown>)}
    >
      <HStack flex={1} minW={0} gap={2} align={"center"}>
        {isLoading && !hasValue && (
          <Skeleton h={"16px"} w={"140px"} bg={"bg.subtle"} />
        )}

        {!isLoading && !hasValue && (
          <P color={"fg.subtle"} lineClamp={1}>
            {placeholder}
          </P>
        )}

        {hasValue && (
          <>
            <HStack gap={0} flexShrink={0} align={"center"}>
              {visibleAvatars.map((emp, index) => (
                <Avatar
                  key={emp.id}
                  name={emp.name}
                  size={"2xs"}
                  colorPalette={emp.colorPalette || themeColorPalette}
                  ml={index > 0 ? -1.5 : 0}
                  ring={"2px"}
                  ringColor={"bg.body"}
                />
              ))}
            </HStack>

            <P lineClamp={1} flex={1} minW={0} fontWeight={"medium"}>
              {summaryLabel}
            </P>

            {mode === "multiple" && selected.length > 1 && (
              <Badge
                variant={"subtle"}
                colorPalette={themeColorPalette}
                flexShrink={0}
              >
                {selected.length}
              </Badge>
            )}
          </>
        )}
      </HStack>

      <HStack
        gap={2}
        pos={"absolute"}
        right={padConfig.space}
        top={"50%"}
        transform={"translateY(-50%)"}
        align={"center"}
        justify={"center"}
      >
        {isLoading && <Loader size={"xs"} />}

        {showClear && (
          <AppIcon
            icon={XCircleIcon}
            weight={"fill"}
            cursor={"pointer"}
            color={"fg.muted"}
            _hover={{ color: "fg" }}
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onClick={onClear}
          />
        )}

        {!isLoading && !showClear && (
          <AppIcon icon={CaretUpDownIcon} color={"fg"} />
        )}
      </HStack>
    </Box>
  );
});
