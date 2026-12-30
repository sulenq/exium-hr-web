// src/design-system/components/navigation/v-navs/v-navs.icon.tsx

import { Box } from "@/design-system/components/layout/box/box";
import { Center } from "@/design-system/components/layout/center/center";
import { NavStackedIcon } from "@/design-system/components/navigation/nav/nav-stacked-icon";
import {
  ACTIVE_ICON_WEIGHT,
  ICON_WEIGHT,
} from "@/design-system/components/navigation/v-navs/v-navs.constants";
import type { VNavIconProps } from "@/design-system/components/navigation/v-navs/v-navs.type";
import { P } from "@/design-system/components/typography/p/p";

export const NavIcon = (props: VNavIconProps) => {
  // Props
  const { nav, expanded = true, weight = ICON_WEIGHT, ...restProps } = props;

  if (nav.icon) {
    return (
      <Center flexShrink={0} boxSize={"22px"}>
        <NavStackedIcon
          icon={nav.icon}
          active={weight === ACTIVE_ICON_WEIGHT}
          weight={weight}
          color={"fg.muted"}
          {...restProps}
        />
      </Center>
    );
  }

  if (expanded) return null;

  const initial = nav.title?.trim().charAt(0).toUpperCase() || "?";

  return (
    <Box
      display={"flex"}
      alignItems={"center"}
      justifyContent={"center"}
      boxSize={4}
      flexShrink={0}
    >
      <P
        fontSize={"xs"}
        fontWeight={"semibold"}
        color={"fg.muted"}
        lineHeight={1}
      >
        {initial}
      </P>
    </Box>
  );
};
