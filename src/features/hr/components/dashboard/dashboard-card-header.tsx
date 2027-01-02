// src/features/hr/components/dashboard/dashboard-card-header.tsx

import { Button } from "@/design-system/components/button/button/button";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { HeaderContainer } from "@/design-system/components/shell/header-container/header-container";
import { Heading } from "@/design-system/components/typography/heading/heading";
import type { DashboardCardHeaderProps } from "@/features/hr/types/hr-dashboard.type";

export function DashboardCardHeader(props: DashboardCardHeaderProps) {
  // Props
  const { title, infoTip, actionLabel, actionTo, right } = props;

  return (
    <HeaderContainer h={"fit"} minH={"72px"} p={4}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"} lineClamp={1}>
          {title}
        </Heading>

        {infoTip && (
          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {infoTip}
          </InfoTip>
        )}
      </HStack>

      {right}

      {!right && actionLabel && actionTo && (
        <NavLink to={actionTo as "/"} asChild={true}>
          <Button variant={"outline"} flexShrink={0}>
            {actionLabel}
          </Button>
        </NavLink>
      )}
    </HeaderContainer>
  );
}
