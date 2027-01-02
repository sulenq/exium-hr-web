// src/features/hr/components/dashboard/executive/executive-insights-card.tsx

import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { ExecutiveInsightsCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";

export function ExecutiveInsightsCard(props: ExecutiveInsightsCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.executive.insights.title"]()}
        infoTip={t["hr.dashboard.executive.insights.info"]()}
      />

      <VStack gap={2} p={4} pt={0} w={"full"}>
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
