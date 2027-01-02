// src/features/hr/components/dashboard/operations/operations-patrol-feed-card.tsx

import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { OperationsPatrolFeedCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { CheckCircleIcon, ClockIcon, WarningIcon } from "@phosphor-icons/react";

export function OperationsPatrolFeedCard(props: OperationsPatrolFeedCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.operations.patrol_feed.title"]()}
        infoTip={t["hr.dashboard.operations.patrol_feed.info"]()}
        actionLabel={t["hr.dashboard.operations.patrol_feed.action"]()}
        actionTo={"/hr/attendance/patrol"}
      />

      <VStack p={4} pt={0} w={"full"}>
        <Timeline.Root>
          {items.map((item) => {
            const icon =
              item.status === "incident"
                ? WarningIcon
                : item.status === "done"
                  ? CheckCircleIcon
                  : ClockIcon;
            return (
              <Timeline.Item key={item.id}>
                <Timeline.Connector>
                  <Timeline.Separator />

                  <Timeline.Indicator
                    bg={`${item.colorPalette}.subtle`}
                    color={`${item.colorPalette}.fg`}
                  >
                    <AppIcon icon={icon} />
                  </Timeline.Indicator>
                </Timeline.Connector>

                <Timeline.Content pb={4}>
                  <HStack
                    justify={"space-between"}
                    align={"center"}
                    gap={2}
                    flexWrap={"wrap"}
                  >
                    <Timeline.Title>{item.siteName}</Timeline.Title>

                    <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                      {item.statusLabel}
                    </Badge>
                  </HStack>

                  <Timeline.Description>
                    {`${item.checkpoint} • ${item.timeLabel}`}
                  </Timeline.Description>

                  <P fontSize={"sm"} color={"fg.muted"} mt={1}>
                    {t["hr.dashboard.operations.patrol_feed.officer_label"]({
                      name: item.officerName,
                    })}
                  </P>
                </Timeline.Content>
              </Timeline.Item>
            );
          })}
        </Timeline.Root>
      </VStack>
    </VStack>
  );
}
