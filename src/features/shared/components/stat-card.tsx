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
  const { children, ...restProps } = props;

  return (
    <P fontWeight={"medium"} color={"fg.muted"} lineClamp={1} {...restProps}>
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

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const resolvedPalette = primary ? themeColorPalette : colorPalette;

  return (
    <Center
      boxSize={8}
      rounded={radii.component}
      bg={`${resolvedPalette}.subtle`}
      color={`${resolvedPalette}.fg`}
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

  // Stores
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const resolvedColor =
    color ??
    (primary
      ? `${themeColorPalette}.fg`
      : colorPalette
        ? `${colorPalette}.fg`
        : undefined);

  return (
    <Heading
      size={"2xl"}
      fontSize={"2xl"}
      fontWeight={"medium"}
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
  const { children, ...restProps } = props;

  return (
    <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1} {...restProps}>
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
