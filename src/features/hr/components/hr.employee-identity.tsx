// src/features/hr/components/hr.employee-identity.tsx

import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { P } from "@/design-system/components/typography/p/p";
import type { HrEmployeeIdentityProps } from "@/features/hr/types/hr-employee-identity.type";

export const HrEmployeeIdentity = (props: HrEmployeeIdentityProps) => {
  // Props
  const { name, subtitle, size = "sm", badge, endContent } = props;

  return (
    <HStack gap={3} align={"center"} w={"full"} minW={0}>
      <Avatar name={name} size={size} flexShrink={0} />

      <VStack flex={1} minW={0}>
        <HStack gap={2} align={"center"} flexWrap={"wrap"}>
          <P fontWeight={"medium"} lineClamp={1}>
            {name}
          </P>

          {badge}
        </HStack>

        {subtitle && (
          <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
            {subtitle}
          </P>
        )}
      </VStack>

      {endContent}
    </HStack>
  );
};
