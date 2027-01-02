// src/features/hr/components/dashboard/executive/executive-insights-card.tsx

import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { ExecutiveInsightsCardProps } from "@/features/hr/types/hr-dashboard.type";

export function ExecutiveInsightsCard(props: ExecutiveInsightsCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack align={"center"} gap={2} minW={0}>
        <Heading size={"sm"}>{"Insight & Alert Eksekutif"}</Heading>

        <InfoTip
          contentProps={{ maxW: "320px", px: 3, py: 2 }}
          appIconProps={{ size: "sm", color: "fg.muted" }}
        >
          {"Temuan penting yang perlu perhatian manajemen."}
        </InfoTip>
      </HStack>

      <VStack gap={2} w={"full"}>
        {items.map((ins) => (
          <VStack
            key={ins.id}
            gap={2}
            p={3}
            rounded={radii.component}
            bg={"bg.subtle"}
            w={"full"}
          >
            <HStack justify={"space-between"} align={"center"} gap={2}>
              <P>{ins.title}</P>

              <Badge variant={"subtle"} colorPalette={"neutral"} flexShrink={0}>
                {ins.metricLabel}
              </Badge>
            </HStack>

            <P fontSize={"sm"} color={"fg.muted"}>
              {ins.description}
            </P>
          </VStack>
        ))}
      </VStack>
    </VStack>
  );
}
