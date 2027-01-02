// src/features/hr/components/dashboard/operations/operations-patrol-feed-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { OperationsPatrolFeedCardProps } from "@/features/hr/types/hr-dashboard.type";
import { CheckCircleIcon, ClockIcon, WarningIcon } from "@phosphor-icons/react";

export function OperationsPatrolFeedCard(props: OperationsPatrolFeedCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack justify={"space-between"} align={"center"} gap={2}>
        <HStack align={"center"} gap={2} minW={0}>
          <Heading size={"sm"}>{"Aktivitas Patroli & Insiden"}</Heading>

          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {"Laporan checkpoint terbaru dari tim lapangan."}
          </InfoTip>
        </HStack>

        <NavLink to={"/hr/attendance/patrol"} asChild={true}>
          <Button variant={"outline"}>{"Detail Patroli"}</Button>
        </NavLink>
      </HStack>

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
                  {`Petugas: ${item.officerName}`}
                </P>
              </Timeline.Content>
            </Timeline.Item>
          );
        })}
      </Timeline.Root>
    </VStack>
  );
}
