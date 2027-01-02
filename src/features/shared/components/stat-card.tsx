// src/features/shared/components/stat-card.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { tintLight } from "@/shared/utils/style/color";
import type {
  StatCardBodyProps,
  StatCardFooterProps,
  StatCardHeaderProps,
  StatCardHelperProps,
  StatCardIconProps,
  StatCardLabelProps,
  StatCardRootProps,
  StatCardValueProps,
} from "@/features/shared/types/stat-card.type";
import { createContext, useContext } from "react";

const StatCardVariantContext = createContext<{ isSolid: boolean }>({
  isSolid: false,
});

const StatCardRoot = (props: StatCardRootProps) => {
  // Props
  const {
    children,
    variant = "default",
    primary = false,
    colorPalette,
    ...restProps
  } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const resolvedPalette = primary
    ? themeColorPalette
    : (colorPalette ?? themeColorPalette);
  const isSolid = variant === "solid";
  const isTinted = variant === "tinted";

  const backgroundImage = isSolid
    ? `radial-gradient(ellipse at 100% 0%, ${tintLight(`{colors.${resolvedPalette}.solid}`, 18)} 0%, {colors.${resolvedPalette}.solid} 72%)`
    : isTinted
      ? `radial-gradient(ellipse at 100% 0%, var(--chakra-colors-${resolvedPalette}-subtle) 0%, transparent 65%)`
      : undefined;

  return (
    <StatCardVariantContext.Provider value={{ isSolid }}>
      <VStack
        gap={3}
        p={4}
        rounded={radii.container}
        bg={isSolid ? `${resolvedPalette}.solid` : "bg.body"}
        bgImage={backgroundImage}
        color={isSolid ? `${resolvedPalette}.contrast` : undefined}
        w={"full"}
        h={"full"}
        transition={"background-color 150ms ease"}
        {...restProps}
      >
        {children}
      </VStack>
    </StatCardVariantContext.Provider>
  );
};

const StatCardHeader = (props: StatCardHeaderProps) => {
  // Props
  const { children, ...restProps } = props;

  return (
    <HStack
      justify={"space-between"}
      align={"center"}
      gap={2}
      minH={"24px"}
      w={"full"}
      {...restProps}
    >
      {children}
    </HStack>
  );
};

const StatCardLabel = (props: StatCardLabelProps) => {
  // Props
  const { children, color, opacity, ...restProps } = props;

  // Contexts
  const { isSolid } = useContext(StatCardVariantContext);

  return (
    <P
      color={color ?? (isSolid ? undefined : "fg.subtle")}
      opacity={opacity ?? (isSolid ? 0.9 : undefined)}
      lineClamp={1}
      {...restProps}
    >
      {children}
    </P>
  );
};

const StatCardIcon = (props: StatCardIconProps) => {
  // Props
  const {
    icon,
    primary = false,
    colorPalette = "neutral",
    iconProps,
    children,
    ...restProps
  } = props;

  // Contexts
  const { isSolid } = useContext(StatCardVariantContext);

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const resolvedPalette = isSolid
    ? themeColorPalette
    : primary
      ? themeColorPalette
      : colorPalette;

  return (
    <Center
      boxSize={8}
      rounded={radii.component}
      bg={
        isSolid
          ? `color-mix(in srgb, var(--chakra-colors-${resolvedPalette}-contrast) 18%, transparent)`
          : `${resolvedPalette}.subtle`
      }
      color={isSolid ? `${resolvedPalette}.contrast` : `${resolvedPalette}.fg`}
      flexShrink={0}
      {...restProps}
    >
      {icon && (
        <AppIcon icon={icon} size={"sm"} weight={"duotone"} {...iconProps} />
      )}
      {children}
    </Center>
  );
};

const StatCardBody = (props: StatCardBodyProps) => {
  // Props
  const { children, ...restProps } = props;

  return (
    <VStack gap={1} w={"full"} {...restProps}>
      {children}
    </VStack>
  );
};

const StatCardValue = (props: StatCardValueProps) => {
  // Props
  const {
    primary = false,
    colorPalette,
    color,
    children,
    ...restProps
  } = props;

  // Contexts
  const { isSolid } = useContext(StatCardVariantContext);

  // Stores
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const resolvedColor =
    color ??
    (isSolid
      ? undefined
      : primary
        ? `${themeColorPalette}.fg`
        : colorPalette
          ? `${colorPalette}.fg`
          : undefined);

  return (
    <Heading
      size={"3xl"}
      fontSize={"3xl"}
      fontWeight={"normal"}
      letterSpacing={"tight"}
      fontVariantNumeric={"tabular-nums"}
      lineHeight={1.05}
      color={resolvedColor}
      {...restProps}
    >
      {children}
    </Heading>
  );
};

const StatCardHelper = (props: StatCardHelperProps) => {
  // Props
  const { children, color, opacity, ...restProps } = props;

  // Contexts
  const { isSolid } = useContext(StatCardVariantContext);

  return (
    <P
      fontSize={"sm"}
      color={color ?? (isSolid ? undefined : "fg.subtle")}
      opacity={opacity ?? (isSolid ? 0.8 : undefined)}
      lineClamp={1}
      {...restProps}
    >
      {children}
    </P>
  );
};

const StatCardFooter = (props: StatCardFooterProps) => {
  // Props
  const { children, ...restProps } = props;

  return (
    <HStack
      align={"center"}
      justify={"center"}
      gap={2}
      minH={"36px"}
      mt={"auto"}
      w={"full"}
      {...restProps}
    >
      {children}
    </HStack>
  );
};

export const StatCard = {
  Root: StatCardRoot,
  Header: StatCardHeader,
  Label: StatCardLabel,
  Icon: StatCardIcon,
  Body: StatCardBody,
  Value: StatCardValue,
  Helper: StatCardHelper,
  Footer: StatCardFooter,
};
