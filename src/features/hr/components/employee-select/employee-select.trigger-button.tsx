// src/features/hr/components/employee-select/employee-select.trigger-button.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { useFieldContextValue } from "@/design-system/components/input/context/field.context";
import { FloatingLabel } from "@/design-system/components/input/floating-label/floating-label";
import { getInputPaddingConfig } from "@/design-system/components/input/utils/input-padding.utils";
import { Box } from "@/design-system/components/layout/box/box";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import { floatingLabelWrapperCss } from "@/design-system/styles/floating-label.css";
import type { EmployeeSelectTriggerProps } from "@/features/hr/types/employee-select.type";
import { formatSelectedEmployeesSummary } from "@/features/hr/utils/employee-select.utils";
import {
  CLICKY_STYLE_PROPS,
  applyClickyScale,
} from "@/shared/constants/styles";
import { isEmptyArray } from "@/shared/utils/data/array";
import { CaretUpDownIcon, XCircleIcon } from "@phosphor-icons/react";
import { forwardRef } from "react";

export const EmployeeSelectTriggerButton = forwardRef<
  HTMLDivElement,
  EmployeeSelectTriggerProps
>(function EmployeeSelectTriggerButton(props, ref) {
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
    floatingLabel: floatingLabelProp = true,
    onClear,
    ...restProps
  } = props;

  // Contexts
  const fieldContext = useFieldContextValue();

  // Stores
  const radii = useThemeStore((s) => s.theme.radii);

  // Derived Values
  const padConfig = getInputPaddingConfig(size);
  const hasValue = !isEmptyArray(selected);
  const isFloatingField =
    floatingLabelProp && fieldContext?.variant === "floating";
  const floatingLabel = isFloatingField ? fieldContext?.label : undefined;
  const isOptional = fieldContext?.optional;
  const isLabelFloating = hasValue;
  const summaryLabel = formatSelectedEmployeesSummary(selected, mode);
  const triggerHeight =
    isFloatingField && floatingLabel
      ? "48px"
      : size === "sm"
        ? 8
        : size === "lg"
          ? 12
          : 10;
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
      pt={isFloatingField && floatingLabel ? "20px" : undefined}
      pb={isFloatingField && floatingLabel ? "6px" : undefined}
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
      data-has-value={hasValue ? "true" : "false"}
      data-manual-float={"true"}
      data-floated={isLabelFloating ? "true" : undefined}
      css={
        isFloatingField && floatingLabel ? floatingLabelWrapperCss : undefined
      }
      {...(isFloatingField &&
        floatingLabel && {
          "data-part": "floating-trigger",
        })}
      {...CLICKY_STYLE_PROPS}
      {...restProps}
      onPointerDown={(e) => {
        if (!isDisabled) {
          applyClickyScale(e.currentTarget);
        }
      }}
      {...({ type: "button" } as Record<string, unknown>)}
    >
      {isFloatingField && floatingLabel && (
        <FloatingLabel
          label={floatingLabel}
          optional={isOptional}
          left={padConfig.px}
          right={`${padConfig.endPaddingPx}px`}
        />
      )}

      <HStack flex={1} minW={0} gap={2} align={"center"}>
        {isLoading && !hasValue && (
          <Skeleton h={"16px"} w={"140px"} bg={"bg.subtle"} />
        )}

        {!isLoading && !hasValue && (
          <P
            minH={"20px"}
            maxH={"20px"}
            lineHeight={"20px"}
            whiteSpace={"nowrap"}
            overflow={"hidden"}
            textOverflow={"ellipsis"}
            display={"inline-block"}
            minW={0}
            color={"fg.subtle"}
            data-placeholder={"true"}
            opacity={isFloatingField && floatingLabel ? 0 : 1}
          >
            {placeholder}
          </P>
        )}

        {hasValue && (
          <P
            minH={"20px"}
            maxH={"20px"}
            lineHeight={"20px"}
            whiteSpace={"nowrap"}
            overflow={"hidden"}
            textOverflow={"ellipsis"}
            display={"inline-block"}
            minW={0}
            color={"fg"}
          >
            {summaryLabel}
          </P>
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
